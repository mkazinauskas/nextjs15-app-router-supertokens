import { ensureSuperTokensBackend } from "@/config/supertokens/backendConfig";
import { NextResponse } from "next/server";
import { withSession } from "supertokens-node/nextjs";

ensureSuperTokensBackend();

export const dynamic = "force-dynamic";

export const GET = async (req: Request) => {
  try {
    return await withSession(req, async (_error, session) => {
      if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
      }

      const accessTokenPayload = session.getAccessTokenPayload();

      return NextResponse.json(
        {
          userId: session.getUserId(),
          email: accessTokenPayload.email,
          payload: accessTokenPayload,
        },
        { status: 200 }
      );
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to load profile",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
};
