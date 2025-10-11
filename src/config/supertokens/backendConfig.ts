import SuperTokens from "supertokens-node";
import Dashboard from "supertokens-node/recipe/dashboard";
import EmailPasswordNode from "supertokens-node/recipe/emailpassword";
import SessionNode from "supertokens-node/recipe/session";
import type { TypeInput } from "supertokens-node/types";
import { appInfo } from "./appInfo";

const isLocalCore =
  !process.env.SUPERTOKENS_CONNECTION_URI &&
  process.env.NODE_ENV !== "production";

const apiKey = process.env.SUPERTOKENS_API_KEY ?? (isLocalCore ? "dev-secret-key" : undefined);

export const backendConfig = (): TypeInput => ({
  framework: "express",
  supertokens: {
    connectionURI:
      process.env.SUPERTOKENS_CONNECTION_URI ??
      (isLocalCore ? "http://localhost:3567" : "https://try.supertokens.com"),
    apiKey,
  },
  appInfo: appInfo,
  recipeList: [
    Dashboard.init({
      apiKey,
      admins: [
        "m.kazinauskas@gmail.com",
      ],
    }),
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
