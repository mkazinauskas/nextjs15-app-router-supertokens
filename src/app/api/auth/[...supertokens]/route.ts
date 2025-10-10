import { ensureSuperTokensBackend } from "@/config/supertokens/backendConfig";
import { getAppDirRequestHandler } from "supertokens-node/nextjs";

ensureSuperTokensBackend();

const handler = getAppDirRequestHandler();

export const dynamic = "force-dynamic";

export { handler as GET, handler as POST, handler as PUT, handler as DELETE, handler as OPTIONS };
