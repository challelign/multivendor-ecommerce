import { SignInView } from "@/modules/auth/ui/views/sign-in-view";
import { createCaller } from "@/trpc/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const SignIn = async () => {
  const caller = await createCaller();
  const session = await caller.auth.session();
  if (session?.user) {
    return redirect("/");
  }
  return <SignInView />;
};

export default SignIn;
