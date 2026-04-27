import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { TRPCError } from "@trpc/server";
import { headers as getHeaders } from "next/headers";
import { loginSchema, registerSchema } from "../schemas";
import { clearAuthCookie, generateAuthCookie } from "../utils";
import { z } from "zod";
import { User } from "@/payload-types";
import { checkEmailConnectivity } from "@/lib/email-check";
import crypto from "crypto";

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

      // 1. Check email connectivity
      const isEmailServiceReachable = await checkEmailConnectivity();
      if (!isEmailServiceReachable) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            "Service is temporarily unreachable. Please try again later or check your internet connection.",
        });
      }

      // 2. Check if user exists
      const existingUser = await ctx.db.find({
        collection: "users",
        limit: 1,
        where: {
          or: [
            { username: { equals: username } },
            { email: { equals: email } },
          ],
        },
        overrideAccess: true,
        showHiddenFields: true,
      });

      if (existingUser.docs.length > 0) {
        const user = existingUser.docs[0];
        if (!user) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "User data is missing",
          });
        }

        if (user && user._verified === false) {
          // Send verification email with req context
          console.log(
            "[Register] Attempting to resend verification email for:",
            user.email,
          );
          try {
            if (typeof (ctx.db as any).sendVerificationEmail === "function") {
              await (ctx.db as any).sendVerificationEmail({
                collection: "users",
                user: user,
                req: { payload: ctx.db } as any,
              });
              console.log(
                "[Register] Verification email successfully triggered via Payload.",
              );
            } else {
              throw new Error("sendVerificationEmail function not found");
            }
          } catch (err) {
            console.error(
              "[Register] Failed to send via Payload, trying direct sendEmail:",
              err,
            );
            // Fallback to direct sendEmail
            let token = (user as any)._verificationToken;

            if (!token) {
              console.log("[Register] Token missing, generating new one...");
              token = crypto.randomBytes(32).toString("hex");
              await ctx.db.update({
                collection: "users",
                id: user.id,
                data: { _verificationToken: token } as any,
                overrideAccess: true,
              });
            }

            if (token) {
              const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;
              try {
                await ctx.db.sendEmail({
                  to: user.email,
                  subject: "Verify your email",
                  html: `Verify your email: <a href="${url}">${url}</a>`,
                });
                console.log(
                  "[Register] Verification email sent successfully via direct sendEmail.",
                );
              } catch (sendErr) {
                console.error(
                  "[Register] CRITICAL: Direct sendEmail failed:",
                  sendErr,
                );
              }
            } else {
              console.error(
                "[Register] Could not send direct email: Token generation or retrieval failed.",
              );
            }
          }
          return {
            success: true,
            message: "Verification email resent. Please check your inbox.",
          };
        }

        throw new TRPCError({
          code: "BAD_REQUEST",
          message:
            user.username === username
              ? "Username already exists"
              : "Email already exists",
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
        tenantId = existingTenants.docs[0].id as string;
      } else {
        // Create new tenant with localized name
        const tenant = await ctx.db.create({
          collection: "tenants" as any,
          data: {
            name: { en: username, am: username },
            slug: username,
            stripeAccountId: "test",
          },
          locale: "all" as any,
          overrideAccess: true,
        });
        tenantId = tenant.id as string;
      }

      try {
        // 3. Create the user
        const newUser = await ctx.db.create({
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

        // 4. Link the tenant owner back to the new user
        await ctx.db.update({
          collection: "tenants" as any,
          id: tenantId,
          data: { owner: newUser.id },
          overrideAccess: true,
        });

        return { success: true };
      } catch (error: any) {
        console.error("Registration error:", error);

        // Manual cleanup if user creation fails
        if (existingTenants.docs.length === 0 && tenantId) {
          try {
            await ctx.db.delete({ collection: "tenants" as any, id: tenantId });
          } catch (e) {}
        }

        if (error instanceof TRPCError) throw error;

        if (error.code === "ENOTFOUND" || error.syscall === "getaddrinfo") {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message:
              "Network error: Unable to connect to the email server. Please check your internet connection.",
          });
        }

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error.message ||
            "An unexpected error occurred during registration.",
        });
      }
    }),

  login: baseProcedure.input(loginSchema).mutation(async ({ input, ctx }) => {
    const { email, password } = input;

    // 1. Check email connectivity first (pre-emptive)
    const isEmailServiceReachable = await checkEmailConnectivity();

    try {
      const data = await ctx.db.login({
        collection: "users",
        data: {
          email,
          password,
        },
      });

      console.log("[LOGIN_DATA]", data);

      // 2. Check if verified (in case login didn't throw)
      if (data.user && data.user._verified === false) {
        if (!isEmailServiceReachable) {
          return {
            success: false,
            redirect: false,
            message:
              "Email service unreachable. Your account is unverified, but we couldn't send a new link. Please try again later.",
            user: null,
            token: null,
          };
        }
        console.log(
          "[Login] Unverified user login detected, resending email for:",
          data.user.email,
        );
        try {
          if (typeof (ctx.db as any).sendVerificationEmail === "function") {
            await (ctx.db as any).sendVerificationEmail({
              collection: "users",
              user: data.user,
              req: { payload: ctx.db } as any,
            });
            console.log(
              "[Login] Verification email successfully triggered via Payload.",
            );
          } else {
            throw new Error("sendVerificationEmail function not found");
          }
        } catch (err) {
          console.error(
            "[Login] Failed to send via Payload, trying direct sendEmail:",
            err,
          );

          // Re-fetch user with overrideAccess and showHiddenFields to get the token
          const fullUser = await ctx.db.findByID({
            collection: "users",
            id: data.user.id,
            overrideAccess: true,
            showHiddenFields: true,
          });

          if (fullUser) {
            let token = (fullUser as any)._verificationToken;
            if (!token) {
              console.log("[Login] Token missing, generating new one...");
              token = crypto.randomBytes(32).toString("hex");
              await ctx.db.update({
                collection: "users",
                id: fullUser.id,
                data: { _verificationToken: token } as any,
                overrideAccess: true,
              });
            }

            if (token) {
              const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;
              try {
                await ctx.db.sendEmail({
                  to: data.user.email,
                  subject: "Verify your email",
                  html: `Verify your email: <a href="${url}">${url}</a>`,
                });
                console.log(
                  "[Login] Verification email sent successfully via direct sendEmail.",
                );
              } catch (sendErr) {
                console.error(
                  "[Login] CRITICAL: Direct sendEmail failed:",
                  sendErr,
                );
              }
            } else {
              console.error(
                "[Login] Could not send direct email: Token missing or user not found.",
              );
            }
          }
        }

        return {
          success: false,
          redirect: true,
          message:
            "Email not verified. A new verification link has been sent to your email.",
          user: null,
          token: null,
        };
      }

      if (!data.token) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Failed to login. Invalid credentials.",
        });
      }

      // 3. Generate Auth Cookie
      await generateAuthCookie({
        prefix: ctx.db.config.cookiePrefix || "payload",
        value: data.token,
      });

      return {
        success: true,
        user: data.user,
        token: data.token,
        exp: data.exp,
      };
    } catch (error: any) {
      // If login failed, check if it was due to verification
      const existingUser = await ctx.db.find({
        collection: "users",
        limit: 1,
        where: { email: { equals: email } },
        overrideAccess: true,
        showHiddenFields: true,
      });

      const user = existingUser.docs[0];
      if (user && user._verified === false) {
        if (!isEmailServiceReachable) {
          return {
            success: false,
            redirect: false,
            message:
              "Email service unreachable. Your account is unverified, but we couldn't send a new link. Please try again later.",
            user: null,
            token: null,
          };
        }
        console.log(
          "[Login Error Catch] Unverified user detected, resending email for:",
          user.email,
        );
        try {
          if (typeof (ctx.db as any).sendVerificationEmail === "function") {
            await (ctx.db as any).sendVerificationEmail({
              collection: "users",
              user: user,
              req: { payload: ctx.db } as any,
            });
            console.log(
              "[Login Error Catch] Verification email successfully triggered via Payload.",
            );
          } else {
            throw new Error("sendVerificationEmail function not found");
          }
        } catch (err) {
          console.error(
            "[Login Error Catch] Failed to send via Payload, trying direct sendEmail:",
            err,
          );

          let token = (user as any)._verificationToken;
          if (!token) {
            console.log(
              "[Login Error Catch] Token missing, generating new one...",
            );
            token = crypto.randomBytes(32).toString("hex");
            await ctx.db.update({
              collection: "users",
              id: user.id,
              data: { _verificationToken: token } as any,
              overrideAccess: true,
            });
          }

          if (token) {
            const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;
            try {
              await ctx.db.sendEmail({
                to: user.email,
                subject: "Verify your email",
                html: `Verify your email: <a href="${url}">${url}</a>`,
              });
              console.log(
                "[Login Error Catch] Verification email sent successfully via direct sendEmail.",
              );
            } catch (sendErr) {
              console.error(
                "[Login Error Catch] CRITICAL: Direct sendEmail failed:",
                sendErr,
              );
            }
          }
        }

        return {
          success: false,
          redirect: true,
          message:
            "Email not verified. A new verification link has been sent to your email.",
          user: null,
          token: null,
        };
      }

      // If it's not a verification issue, re-throw the error
      if (error instanceof TRPCError) throw error;

      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: error.message || "Failed to login. Invalid credentials.",
      });
    }
  }),
  /**
   * This verifyEmail is call in <VerifyEmailView /> verify-email-view.tsx
   */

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

      // Check email connectivity
      const isEmailServiceReachable = await checkEmailConnectivity();
      if (!isEmailServiceReachable) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            "Email service is temporarily unreachable. Please try again later.",
        });
      }

      await ctx.db.forgotPassword({
        collection: "users",
        data: { email },
        overrideAccess: true,
      } as any);

      return { success: true };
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
      await ctx.db.resetPassword({
        collection: "users",
        data: {
          token,
          password,
        },
        overrideAccess: true,
      });

      return { success: true };
    }),

  resendVerification: baseProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input, ctx }) => {
      const { email } = input;

      // 1. Check email connectivity
      const isEmailServiceReachable = await checkEmailConnectivity();
      if (!isEmailServiceReachable) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            "Email service is temporarily unreachable. Please try again later.",
        });
      }

      // 2. Find user
      const existingUser = await ctx.db.find({
        collection: "users",
        limit: 1,
        where: { email: { equals: email } },
        overrideAccess: true,
        showHiddenFields: true,
      });

      const user = existingUser.docs[0];
      if (!user) {
        // Return success for security (prevent email enumeration)
        return { success: true };
      }

      if (user._verified) {
        return { success: true, message: "Account already verified" };
      }

      // 3. Send verification email with fallback
      console.log(
        "[Resend] Attempting to resend verification email for:",
        user.email,
      );
      try {
        if (typeof (ctx.db as any).sendVerificationEmail === "function") {
          await (ctx.db as any).sendVerificationEmail({
            collection: "users",
            user: user,
            req: { payload: ctx.db } as any,
          });
          console.log(
            "[Resend] Verification email successfully triggered via Payload.",
          );
        } else {
          throw new Error("sendVerificationEmail function not found");
        }
      } catch (err) {
        console.error(
          "[Resend] Failed to send via Payload, trying direct sendEmail:",
          err,
        );
        // Fallback to direct sendEmail
        let token = (user as any)._verificationToken;
        if (!token) {
          console.log("[Resend] Token missing, generating new one...");
          token = crypto.randomBytes(32).toString("hex");
          await ctx.db.update({
            collection: "users",
            id: user.id,
            data: { _verificationToken: token } as any,
            overrideAccess: true,
          });
        }

        if (token) {
          const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;
          await ctx.db.sendEmail({
            to: user.email,
            subject: "Verify your email",
            html: `Verify your email: <a href="${url}">${url}</a>`,
          });
          console.log("[Resend] Verification email sent via direct sendEmail.");
        }
      }

      return { success: true };
    }),
  logout: baseProcedure.mutation(async ({ ctx }) => {
    // Clear the authentication cookie
    await clearAuthCookie({
      prefix: ctx.db.config.cookiePrefix,
    });

    return { success: true };
  }),
});
