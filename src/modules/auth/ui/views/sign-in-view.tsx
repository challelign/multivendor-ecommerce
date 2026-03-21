"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { TRPCClientErrorLike } from "@trpc/client";
import { useForm } from "react-hook-form";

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
import { loginSchema } from "@/modules/auth/schemas";
import Link from "next/link";
import z from "zod";

import { useTRPC } from "@/trpc/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { AppRouter } from "@/trpc/routers/_app";
import { Poppins } from "next/font/google";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { ArrowRight, Lock, Mail } from "lucide-react";

import { AuthSidebar } from "../components/auth-sidebar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "400"],
});

export const SignInView = () => {
  const t = useTranslations("LoginPage");
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  /**login function return in this format
   *  success: false,
      redirect: true,
      message:"Email not verified. A new verification link has been sent to your email.",
      user: null,
      token: null,
   */
  const { mutate: login, isPending } = useMutation(
    trpc.auth.login.mutationOptions({
      onError: (error: TRPCClientErrorLike<AppRouter>) => {
        toast.error(error.message);
      },
      onSuccess: async (data) => {
        if (data.success === false) {
          toast.error(data.message || "Email not verified");
          if ((data as any).redirect !== false) {
            router.push(
              `/verify-email/pending?email=${form.getValues("email")}`,
            );
          }
          return;
        }
        await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
        toast.success(t("loginSuccess"));
        router.push("/");
      },
    }),
  );

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    login(values);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left: Form Panel */}
      <div className="flex-1 lg:w-[60%] lg:max-w-[800px] bg-white flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-12 lg:py-0">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-8 max-w-sm w-full mx-auto"
          >
            {/* Brand + Nav */}
            <div className="flex items-center justify-between">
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
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-sm font-medium text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-full px-4"
              >
                <Link prefetch href="/sign-up">
                  {t("signupLink")} →
                </Link>
              </Button>
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-neutral-900">
                {t("loginDescription")}
              </h1>
              <p className="text-neutral-500 text-sm">
                {t("loginDesciptionSubtitle")}
              </p>
            </div>

            {/* Fields */}
            <div className="space-y-5">
              <FormField
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-neutral-800">
                      {t("email")}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400 pointer-events-none" />
                        <Input
                          {...field}
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10 h-12 bg-neutral-50 border-2 border-neutral-200 focus-visible:border-black focus-visible:ring-0 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 transition-colors"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel className="text-sm font-semibold text-neutral-800">
                        {t("password")}
                      </FormLabel>
                      <Link
                        href="/forgot-password"
                        className="text-xs text-neutral-400 hover:text-black transition-colors font-medium underline-offset-2 hover:underline"
                      >
                        {t("forgotPassword")}
                      </Link>
                    </div>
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
              {isPending ? t("signingIn") : t("loginButton")}
              {!isPending && <ArrowRight className="size-4" />}
            </Button>

            <p className="text-center text-xs text-neutral-400">
              {t("noAccount")}{" "}
              <Link
                href="/sign-up"
                className="font-semibold text-black hover:underline underline-offset-2"
              >
                {t("signUpFree")}
              </Link>
            </p>
          </form>
        </Form>
      </div>

      {/* Right: Sidebar (full height, fills remaining space) */}
      <div className="hidden lg:flex flex-1 flex-col">
        <AuthSidebar />
      </div>
    </div>
  );
};
