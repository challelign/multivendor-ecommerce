import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { TRPCError } from "@trpc/server";
import { headers as getHeaders } from "next/headers";
import { loginSchema, registerSchema } from "../schemas";
import { generateAuthCookie } from "../utils";
import { z } from "zod";

export const authRouter = createTRPCRouter({
  session: baseProcedure.query(async ({ ctx }) => {
    const headers = await getHeaders();
    const session = await ctx.db.auth({ headers });
    return session;
  }),
  register: baseProcedure
    .input(registerSchema)
    .mutation(async ({ input, ctx }) => {
      const { email, password, username } = input;

      try {
        // 1. Check if user already exists (by username or email)
        const existingUsers = await ctx.db.find({
          collection: "users" as any,
          where: {
            or: [
              { username: { equals: username } },
              { email: { equals: email } },
            ],
          },
        });

        const existingUser = existingUsers.docs[0];

        if (existingUser) {
          // If user is already verified, they cannot register again
          if (existingUser._verified) {
            throw new TRPCError({
              code: "BAD_REQUEST",
              message: "Username or email already exists",
            });
          }

          // If user exists but is NOT verified, and the email matches, resend verification
          if (existingUser.email === email) {
            await (ctx.db as any).sendVerificationEmail({
              collection: "users",
              user: existingUser,
            });
            return {
              success: true,
              message: "Verification email resent. Please check your inbox.",
            };
          }

          // If email doesn't match but username is taken
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Username already exists",
          });
        }

        // 2. Check if tenant already exists (slug matches username)
        const existingTenants = await ctx.db.find({
          collection: "tenants" as any,
          limit: 1,
          where: {
            slug: {
              equals: username,
            },
          },
        });

        let tenantId = "";
        if (existingTenants.docs.length > 0) {
          // If tenant exists but user check passed, it means it's an orphaned tenant or partial registration
          tenantId = existingTenants.docs[0].id;
        } else {
          // Create new tenant
          const tenant = await ctx.db.create({
            collection: "tenants" as any,
            data: {
              name: username,
              slug: username,
              stripeAccountId: "test",
            },
            locale: ctx.locale as any,
          });
          tenantId = tenant.id as string;
        }

        // 3. Create the user
        await ctx.db.create({
          collection: "users" as any,
          data: {
            email,
            password,
            username,
            tenants: [
              {
                tenant: tenantId,
              },
            ],
          },
        });

        return { success: true };
      } catch (error: any) {
        console.error("Registration error:", error);
        if (error instanceof TRPCError) throw error;

        if (error.code === "ENOTFOUND" || error.syscall === "getaddrinfo") {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Network error: Unable to connect to the email server. Please check your internet connection.",
          });
        }

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: error.message || "An unexpected error occurred during registration.",
        });
      }
    }),

  login: baseProcedure.input(loginSchema).mutation(async ({ input, ctx }) => {
    const { email, password } = input;
    const data = await ctx.db.login({
      collection: "users" as any,
      data: {
        email,
        password,
      },
    });

    if (!data.token) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Failed to login, Invalid credentials",
      });
    }

    await generateAuthCookie({
      prefix: ctx.db.config.cookiePrefix || "payload",
      value: data.token,
    });

    return data;
  }),

  verifyEmail: baseProcedure
    .input(z.object({ token: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const { token } = input;
      const result = await ctx.db.verifyEmail({
        collection: "users",
        token,
        overrideAccess: true,
      } as any);

      if (!result) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Invalid or expired verification token",
        });
      }

      return { success: true };
    }),

  forgotPassword: baseProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input, ctx }) => {
      const { email } = input;
      try {
        await ctx.db.forgotPassword({
          collection: "users",
          data: { email },
          overrideAccess: true,
        } as any);

        return { success: true };
      } catch (error: any) {
        console.error("Forgot password error:", error);
        if (error.code === "ENOTFOUND" || error.syscall === "getaddrinfo") {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Network error: Unable to connect to the email server. Please check your internet connection.",
          });
        }
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: error.message || "Failed to send reset email. Please try again later.",
        });
      }
    }),

  resetPassword: baseProcedure
    .input(
      z.object({
        token: z.string(),
        password: z.string().min(8),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const { token, password } = input;
      try {
        await ctx.db.resetPassword({
          collection: "users",
          data: {
            token,
            password,
          },
          overrideAccess: true,
        } as any);

        return { success: true };
      } catch (error: any) {
        console.error("Reset password error:", error);
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: error.message || "Failed to reset password. The link may be expired.",
        });
      }
    }),
});
