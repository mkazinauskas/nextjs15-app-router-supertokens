import EmailPasswordReact from "supertokens-auth-react/recipe/emailpassword";
import SessionReact from "supertokens-auth-react/recipe/session";
import type { SuperTokensConfig } from "supertokens-auth-react";

const apiDomain =
  process.env.NEXT_PUBLIC_API_DOMAIN ?? "http://localhost:3000";
const websiteDomain =
  process.env.NEXT_PUBLIC_WEBSITE_DOMAIN ?? "http://localhost:3000";

const isLocalCore =
  !process.env.SUPERTOKENS_CONNECTION_URI &&
  process.env.NODE_ENV !== "production";

export const frontendConfig = (): SuperTokensConfig => ({
  appInfo: {
    appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Next.js App Router",
    apiDomain,
    websiteDomain,
    apiBasePath: "/api/auth",
    websiteBasePath: "/auth",
  },
  recipeList: [
    EmailPasswordReact.init(),
    SessionReact.init({
      sessionTokenBackendDomain: isLocalCore ? apiDomain : undefined,
    }),
  ],
  getRedirectionURL: async (context) => {
    if (context.action === "SUCCESS") {
      if (context.redirectToPath !== undefined) {
        return context.redirectToPath;
      }

      return "/dashboard";
    }

    return undefined;
  },
});
