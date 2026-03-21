"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";
import z from "zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Poppins } from "next/font/google";
import { useTranslations } from "next-intl";
import { Lock, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { AuthSidebar } from "../components/auth-sidebar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "400"],
});

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
/**From  Reset Passwrod email link
 *  Reset your password: http://localhost:3000/reset-password?token=de015227c762185f09ef9c77b6020ef076e029c4
 */
export const ResetPasswordView = () => {
  const t = useTranslations("LoginPage");
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const trpc = useTRPC();

  const { mutate: resetPassword, isPending } = useMutation(
    trpc.auth.resetPassword.mutationOptions({
      onSuccess: () => {
        toast.success(
          t("resetPasswordSuccess") || "Password updated successfully.",
        );
        router.push("/sign-in");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: z.infer<typeof resetPasswordSchema>) => {
    if (!token) {
      toast.error("Invalid or missing reset token.");
      return;
    }
    resetPassword({
      token,
      password: values.password,
    });
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center">
        <div className="space-y-4 max-w-sm">
          <h1 className="text-2xl font-bold">Invalid Token</h1>
          <p className="text-neutral-500">
            The reset token is missing or invalid. Please request a new reset
            link.
          </p>
          <Button asChild className="w-full">
            <Link href="/forgot-password">Request Reset Link</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row ">
      <div className="flex-1 lg:w-[60%] lg:max-w-[800px] bg-white flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-12 lg:py-0">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-7 max-w-sm w-full mx-auto"
          >
            {/* Brand */}
            <Link href="/">
              <span
                className={cn(
                  "text-2xl font-bold tracking-tight text-neutral-900",
                  poppins.className,
                )}
              >
                hulubedej
              </span>
            </Link>

            {/* Heading */}
            <div className="space-y-2">
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-neutral-900">
                {t("resetPasswordTitle") || "Set new password"}
              </h1>
              <p className="text-neutral-500 text-sm">
                {t("resetPasswordSubtitle") ||
                  "Pick something secure this time."}
              </p>
            </div>

            {/* Fields */}
            <div className="space-y-4">
              <FormField
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-neutral-800">
                      {t("newPassword") || "New Password"}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400 pointer-events-none" />
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 h-12 bg-neutral-50 border-2 border-neutral-200 focus-visible:border-black focus-visible:ring-0 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 transition-colors"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-neutral-800">
                      {t("confirmPassword") || "Confirm Password"}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400 pointer-events-none" />
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 h-12 bg-neutral-50 border-2 border-neutral-200 focus-visible:border-black focus-visible:ring-0 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 transition-colors"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit */}
            <Button
              disabled={isPending}
              type="submit"
              size="lg"
              className="h-13 text-base font-semibold bg-black text-white hover:bg-neutral-800 rounded-xl transition-all active:scale-[0.98] flex items-center gap-2"
            >
              {isPending
                ? t("updating") || "Updating..."
                : t("updatePassword") || "Update Password"}
              {!isPending && <ArrowRight className="size-4" />}
            </Button>
          </form>
        </Form>
      </div>

      <div className="hidden lg:flex flex-1 flex-col">
        <AuthSidebar />
      </div>
    </div>
  );
};
