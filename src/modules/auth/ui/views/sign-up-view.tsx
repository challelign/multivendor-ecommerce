"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { registerSchema } from "@/modules/auth/schemas";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import z from "zod";
import { Poppins } from "next/font/google";
import { useTranslations } from "next-intl";
import { ArrowRight, AtSign, Lock, Mail } from "lucide-react";

import { AuthSidebar } from "../components/auth-sidebar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "400"],
});

export const SignUpView = () => {
  const t = useTranslations("LoginPage");
  const router = useRouter();

  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { mutate: register, isPending } = useMutation(
    trpc.auth.register.mutationOptions({
      onError: (error) => {
        console.log("[SIGN)UP_ERROR_LOG]", error.shape);
        toast.error(error.message);
      },
      onSuccess: (data) => {
        if (data.message) {
          toast.success(data.message);
        } else {
          toast.success(
            t("signupSuccessVerify") ||
              "Please check your email to verify your account.",
          );
        }
        router.push(`/verify-email/pending?email=${form.getValues("email")}`);
      },
    }),
  );

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
      username: "",
    },
  });

  const onSubmit = (values: z.infer<typeof registerSchema>) => {
    register(values);
  };

  const username = form.watch("username");
  const usernameErrors = form.formState.errors.username;
  const showPreview = username && !usernameErrors;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row ">
      {/* Left: Form Panel */}
      {/* <div className="flex-1 lg:w-[42%] lg:max-w-[560px] bg-white flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-12 lg:py-0"> */}
      <div className="flex-1 lg:w-[60%] lg:max-w-[800px] bg-white flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-12 lg:py-0">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-7 max-w-sm w-full mx-auto"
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
                <Link prefetch href="/sign-in">
                  {t("loginLink")} →
                </Link>
              </Button>
            </div>

            {/* Heading */}
            <div className="space-y-2 ">
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-neutral-900">
                {t("signUpDesciption")}
              </h1>
              <p className="text-neutral-500 text-sm">
                {t("signUpDesciptionSubtitle")}
              </p>
            </div>

            {/* Fields */}
            <div className="space-y-4">
              <FormField
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-neutral-800">
                      {t("username")}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400 pointer-events-none" />
                        <Input
                          {...field}
                          placeholder="your-store-name"
                          className="pl-10 h-12 bg-neutral-50 border-2 border-neutral-200 focus-visible:border-black focus-visible:ring-0 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 transition-colors"
                        />
                      </div>
                    </FormControl>
                    <FormDescription
                      className={cn(
                        "hidden text-xs",
                        showPreview &&
                          "flex items-center gap-1 text-emerald-600 font-medium",
                      )}
                    >
                      <span>✓ {t("tenatShop")}</span>
                      <strong className="text-black">{username}</strong>
                      <span>.shop.com</span>
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                    <FormLabel className="text-sm font-semibold text-neutral-800">
                      {t("password")}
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

            {/* Terms */}
            <p className="text-xs text-neutral-400 leading-relaxed -mt-1">
              {t("termsAgreement")}{" "}
              <span className="font-semibold text-neutral-600 hover:text-black cursor-pointer">
                {t("termsOfService")}
              </span>{" "}
              {t("and")}{" "}
              <span className="font-semibold text-neutral-600 hover:text-black cursor-pointer">
                {t("privacyPolicy")}
              </span>
              .
            </p>

            {/* Submit */}
            <Button
              disabled={isPending}
              type="submit"
              size="lg"
              className="h-13 text-base font-semibold bg-black text-white hover:bg-neutral-800 rounded-xl transition-all active:scale-[0.98] flex items-center gap-2"
            >
              {isPending ? t("creatingAccount") : t("signupButton")}
              {!isPending && <ArrowRight className="size-4" />}
            </Button>

            <p className="text-center text-xs text-neutral-400">
              {t("alreadyHaveAccount")}{" "}
              <Link
                href="/sign-in"
                className="font-semibold text-black hover:underline underline-offset-2"
              >
                {t("goToSignIn")}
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
