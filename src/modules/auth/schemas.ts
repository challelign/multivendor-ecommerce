import z from "zod";

export const loginSchema = z.object({
  email: z.string().email("invalidEmail"),
  password: z.string().min(1, "passwordRequired"),
});

export const registerSchema = z.object({
  email: z.string().email("invalidEmail"),
  password: z.string().min(6, "passwordMin"),
  username: z
    .string()
    .min(3, "usernameMin")
    .max(63, "usernameMax")
    .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/, "usernameRegex")
    .refine((val) => !val.includes("--"), "usernameHyphens")
    .transform((val) => val.toLowerCase()),
});
