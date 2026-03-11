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
  const { mutate: login, isPending } = useMutation(
    trpc.auth.login.mutationOptions({
      onError: (error: TRPCClientErrorLike<AppRouter>) => {
        toast.error(error.message);
      },
      onSuccess: async () => {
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
    <div className="flex flex-col lg:flex-row min-h-screen">
      <div className="bg-[#FAF9F6] w-full lg:flex-1 overflow-y-auto flex flex-col justify-center">
        <div className="w-full max-w-xl mx-auto p-8 lg:p-20">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-10"
            >
              <div className="flex items-center justify-between mb-2">
                <Link href="/">
                  <span
                    className={cn(
                      "text-2xl font-bold tracking-tight",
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
                  className="text-base border-none hover:bg-transparent hover:underline px-0"
                >
                  <Link prefetch href="/sign-up">
                    {t("signupLink")}
                  </Link>
                </Button>
              </div>

              <div className="space-y-2">
                <h1 className="text-5xl font-bold tracking-tight text-neutral-900">
                  {t("loginDescription")}
                </h1>
                <p className="text-neutral-500 text-lg">
                  Welcome back! Please enter your details.
                </p>
              </div>

              <div className="space-y-6">
                <FormField
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                        {t("email")}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          className="h-14 text-lg bg-white border-neutral-200 focus:ring-black rounded-2xl"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                        {t("password")}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="password"
                          className="h-14 text-lg bg-white border-neutral-200 focus:ring-black rounded-2xl"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                disabled={isPending}
                type="submit"
                size="lg"
                className="h-16 text-lg font-bold bg-black text-white hover:bg-pink-400 hover:text-black rounded-2xl shadow-xl transition-all active:scale-95"
              >
                {t("loginButton")}
              </Button>
            </form>
          </Form>
        </div>
      </div>
      <div className="hidden lg:block lg:w-[40%]">
        <AuthSidebar />
      </div>
    </div>
  );
};
