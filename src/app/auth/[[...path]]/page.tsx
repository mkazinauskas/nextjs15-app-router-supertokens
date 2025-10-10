'use client';

import { EmailPasswordPreBuiltUI } from "supertokens-auth-react/recipe/emailpassword/prebuiltui";
import { AuthPage } from "supertokens-auth-react/ui";

export default function AuthRoute() {
  return <AuthPage preBuiltUIList={[EmailPasswordPreBuiltUI]} />;
}
