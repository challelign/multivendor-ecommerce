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
        toast.error(error.message);
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
        toast.success(t("signupSuccess"));
        router.push("/");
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
    // <div className="grid grid-cols-1 lg:grid-cols-5 h-screen">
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
                  <Link prefetch href="/sign-in">
                    {t("loginLink")}
                  </Link>
                </Button>
              </div>

              <div className="space-y-2">
                <h1 className="text-5xl font-bold tracking-tight text-neutral-900">
                  {t("signUpDesciption")}
                </h1>
                <p className="text-neutral-500 text-lg">
                  Join our community today.
                </p>
              </div>

              <div className="space-y-6">
                <FormField
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                        {t("username")}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="h-14 text-lg bg-white border-neutral-200 focus:ring-black rounded-2xl"
                        />
                      </FormControl>
                      <FormDescription
                        className={cn(
                          "hidden",
                          showPreview && "block text-blue-600 font-medium",
                        )}
                      >
                        {t("tenatShop")} &nbsp;
                        <strong>{username}</strong>.shop.com
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
                {t("signupButton")}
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
