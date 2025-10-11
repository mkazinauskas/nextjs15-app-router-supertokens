'use client';

import { ReactNode, useEffect, useState } from "react";
import SuperTokens, { SuperTokensWrapper } from "supertokens-auth-react";
import { frontendConfig } from "@/config/supertokens/frontendConfig";

let superTokensFrontendInitialised = false;

const initSuperTokensFrontend = () => {
  if (typeof window === "undefined" || superTokensFrontendInitialised) {
    return;
  }

  SuperTokens.init(frontendConfig());
  superTokensFrontendInitialised = true;
};

export function Providers({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isReady) {
      initSuperTokensFrontend();
      setIsReady(true);
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return <SuperTokensWrapper>{children}</SuperTokensWrapper>;
}
