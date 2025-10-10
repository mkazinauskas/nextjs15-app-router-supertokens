import SuperTokens from "supertokens-node";
import EmailPasswordNode from "supertokens-node/recipe/emailpassword";
import SessionNode from "supertokens-node/recipe/session";
import type { TypeInput } from "supertokens-node/types";

const apiDomain =
  process.env.NEXT_PUBLIC_API_DOMAIN ?? "http://localhost:3000";
const websiteDomain =
  process.env.NEXT_PUBLIC_WEBSITE_DOMAIN ?? "http://localhost:3000";
const isLocalCore =
  !process.env.SUPERTOKENS_CONNECTION_URI &&
  process.env.NODE_ENV !== "production";

export const backendConfig = (): TypeInput => ({
  framework: "express",
  supertokens: {
    connectionURI:
      process.env.SUPERTOKENS_CONNECTION_URI ??
      (isLocalCore ? "http://localhost:3567" : "https://try.supertokens.com"),
    apiKey: process.env.SUPERTOKENS_API_KEY ?? (isLocalCore ? "dev-secret-key" : undefined),
  },
  appInfo: {
    appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Next.js App Router",
    apiDomain,
    websiteDomain,
    apiBasePath: "/api/auth",
    websiteBasePath: "/auth",
  },
  recipeList: [
    EmailPasswordNode.init(),
    SessionNode.init({
      exposeAccessTokenToFrontendInCookieBasedAuth: true,
    }),
  ],
  isInServerlessEnv: true,
});

let initialized = false;

export const ensureSuperTokensBackend = () => {
  if (!initialized) {
    SuperTokens.init(backendConfig());
    initialized = true;
  }
};
