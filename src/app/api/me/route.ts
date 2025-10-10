import { ensureSuperTokensBackend } from "@/config/supertokens/backendConfig";
import { NextResponse } from "next/server";
import { withSession } from "supertokens-node/nextjs";

ensureSuperTokensBackend();

export const dynamic = "force-dynamic";

export const GET = async (req: Request) =>
  withSession(req, async (error, session) => {
    if (error) {
      throw error;
    }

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
