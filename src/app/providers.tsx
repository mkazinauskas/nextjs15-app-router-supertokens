'use client';

import { ReactNode } from "react";
import SuperTokens, { SuperTokensWrapper } from "supertokens-auth-react";
import { frontendConfig } from "@/config/supertokens/frontendConfig";

let superTokensFrontendInitialised = false;

const initSuperTokensFrontend = () => {
  if (typeof window === "undefined") {
    return;
  }

  if (!superTokensFrontendInitialised) {
    SuperTokens.init(frontendConfig());
    superTokensFrontendInitialised = true;
  }
};

export function Providers({ children }: { children: ReactNode }) {
  initSuperTokensFrontend();

  return <SuperTokensWrapper>{children}</SuperTokensWrapper>;
}
