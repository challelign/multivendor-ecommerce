import { VerifyEmailPendingView } from "@/modules/auth/ui/views/verify-email-pending-view";
import { Suspense } from "react";

const Page = () => {
  return (
    <Suspense>
      <VerifyEmailPendingView />
    </Suspense>
  );
};

export default Page;
