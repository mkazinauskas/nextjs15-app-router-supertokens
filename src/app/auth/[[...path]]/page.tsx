'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { EmailPasswordPreBuiltUI } from "supertokens-auth-react/recipe/emailpassword/prebuiltui";
import { AuthPage } from "supertokens-auth-react/ui";
import { useSessionContext } from "supertokens-auth-react/recipe/session";

export default function AuthRoute() {
  const router = useRouter();
  const session = useSessionContext();

  useEffect(() => {
    if (!session.loading && session.doesSessionExist) {
      router.replace("/dashboard");
    }
  }, [session.loading, session.doesSessionExist, router]);

  if (!session.loading && session.doesSessionExist) {
    return null;
  }

  return <AuthPage preBuiltUIList={[EmailPasswordPreBuiltUI]} />;
}
