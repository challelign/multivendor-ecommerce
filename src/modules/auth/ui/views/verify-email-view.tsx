"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "400"],
});
// From Email Verification
// Verify your email: http://localhost:3000/verify-email?token=346f1710b6f7b8be4f9d62e4330c85e35b32119493bbe4aa9f5c3c76aab3c95d
export const VerifyEmailView = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const trpc = useTRPC();
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );

  const { mutate: verify } = useMutation(
    trpc.auth.verifyEmail.mutationOptions({
      onSuccess: () => {
        setStatus("success");
        toast.success("Email verified successfully!");
        setTimeout(() => router.push("/sign-in"), 3000);
      },
      onError: (error) => {
        setStatus("error");
        toast.error(error.message);
      },
    }),
  );

  useEffect(() => {
    if (token) {
      verify({ token });
    } else {
      setStatus("error");
    }
  }, [token, verify]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 p-8">
      <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-sm border border-neutral-100 flex flex-col items-center text-center gap-6">
        {/* Brand */}
        <Link href="/">
          <span
            className={cn(
              "text-2xl font-bold tracking-tight text-neutral-900 mb-4",
              poppins.className,
            )}
          >
            hulubedej
          </span>
        </Link>

        {status === "loading" && (
          <>
            <Loader2 className="size-16 text-black animate-spin" />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-neutral-900">
                Verifying your email
              </h1>
              <p className="text-neutral-500">
                Please wait while we confirm your email address.
              </p>
            </div>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2 className="size-16 text-emerald-500" />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-neutral-900">
                Email Verified!
              </h1>
              <p className="text-neutral-500">
                Your account is now active. Redirecting you to login...
              </p>
            </div>
            <Button asChild className="w-full h-12 rounded-xl">
              <Link href="/sign-in">Sign In Now</Link>
            </Button>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="size-16 text-rose-500" />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-neutral-900">
                Verification Failed
              </h1>
              <p className="text-neutral-500">
                The link is invalid or has expired. Please try signing up again
                or contact support.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="w-full h-12 rounded-xl"
            >
              <Link href="/sign-up">Back to Sign Up</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
