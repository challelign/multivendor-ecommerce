"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";
import z from "zod";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useTranslations } from "next-intl";
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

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

const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

  export const ForgotPasswordView = () => {
  const t = useTranslations("LoginPage");
  const [isSent, setIsSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const trpc = useTRPC();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && isSent) {
      // Optional: Reset isSent if you want them to be able to try again after 3 mins
      // setIsSent(false); 
    }
    return () => clearInterval(timer);
  }, [countdown, isSent]);

  const { mutate: forgotPassword, isPending } = useMutation(
    trpc.auth.forgotPassword.mutationOptions({
      onSuccess: () => {
        toast.success(t("forgotPasswordSuccess") || "Reset link sent to your email.");
        setIsSent(true);
        setCountdown(180); // 3 minutes
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  const form = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (values: z.infer<typeof forgotPasswordSchema>) => {
    forgotPassword(values);
  };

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
                {t("forgotPasswordTitle") || "Forgot password?"}
              </h1>
              <p className="text-neutral-500 text-sm">
                {t("forgotPasswordSubtitle") || "Enter your email to receive a reset link."}
              </p>
            </div>

            {/* Fields */}
            {!isSent ? (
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
            ) : (
              <div className="bg-green-50 border-2 border-green-100 rounded-2xl p-6 flex flex-col items-center gap-3 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="size-12 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="size-6 text-white" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-green-900">
                    Email is already sent!
                  </p>
                  <p className="text-sm text-green-700">
                    Please check your email box for the reset link.
                  </p>
                </div>
              </div>
            )}

            {/* Submit */}
            <Button
              disabled={isPending || countdown > 0}
              type="submit"
              size="lg"
              className="h-13 text-base font-semibold bg-black text-white hover:bg-neutral-800 rounded-xl transition-all active:scale-[0.98] flex items-center gap-2"
            >
              {isPending ? (
                t("sending") || "Sending..."
              ) : countdown > 0 ? (
                `Wait ${Math.floor(countdown / 60)}:${(countdown % 60).toString().padStart(2, "0")}`
              ) : (
                t("sendResetLink") || "Send Reset Link"
              )}
              {!isPending && countdown === 0 && <ArrowRight className="size-4" />}
            </Button>

            <Link
              href="/sign-in"
              className="flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-black transition-colors"
            >
              <ArrowLeft className="size-4" />
              {t("backToLogin") || "Back to login"}
            </Link>
          </form>
        </Form>
      </div>

      <div className="hidden lg:flex flex-1 flex-col">
        <AuthSidebar />
      </div>
    </div>
  );
};
