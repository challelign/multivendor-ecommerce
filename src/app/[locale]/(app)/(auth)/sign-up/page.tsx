import { SignUpView } from "@/modules/auth/ui/views/sign-up-view";
import { createCaller } from "@/trpc/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const SignUp = async () => {
  const caller = await createCaller();
  const session = await caller.auth.session();
  console.log("[USER]", session.user);
  if (session?.user) {
    return redirect("/");
  }
  return <SignUpView />;
};

export default SignUp;
