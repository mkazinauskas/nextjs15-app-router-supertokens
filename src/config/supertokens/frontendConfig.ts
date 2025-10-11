import EmailPasswordReact from "supertokens-auth-react/recipe/emailpassword";
import SessionReact from "supertokens-auth-react/recipe/session";
import type { SuperTokensConfig } from "supertokens-auth-react";

import { appInfo } from "./appInfo";

const apiDomain =
  process.env.NEXT_PUBLIC_API_DOMAIN ?? "http://localhost:3000";

const isLocalCore =
  !process.env.SUPERTOKENS_CONNECTION_URI &&
  process.env.NODE_ENV !== "production";

const resolvePostAuthRedirect = () => {
  if (typeof window === "undefined") {
    return "/dashboard";
  }

  try {
    const currentUrl = new URL(window.location.href);
    return currentUrl.searchParams.get("redirectToPath") ?? "/dashboard";
  } catch {
    return "/dashboard";
  }
};

export const frontendConfig = (): SuperTokensConfig => ({
  appInfo,
  recipeList: [
    EmailPasswordReact.init({
      onHandleEvent: async (context) => {
        if (context.action === "SUCCESS" && typeof window !== "undefined") {
          const destination = resolvePostAuthRedirect();
          window.location.replace(destination);
        }
      },
    }),
    SessionReact.init({
      sessionTokenBackendDomain: isLocalCore ? apiDomain : undefined,
    }),
  ],
  getRedirectionURL: async (ctx) => {
    if (ctx.action === "SUCCESS") {
      return resolvePostAuthRedirect();
    }

    return undefined;
  },
});
