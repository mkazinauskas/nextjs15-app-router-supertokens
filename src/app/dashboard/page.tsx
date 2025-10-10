'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import SessionReact, {
  SessionAuth,
  useSessionContext,
} from "supertokens-auth-react/recipe/session";

type ProfileResponse = {
  userId: string;
  email?: string | null;
  payload: Record<string, unknown>;
};

function DashboardContent() {
  const router = useRouter();
  const session = useSessionContext();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const handleSignOut = useCallback(async () => {
    await SessionReact.signOut();
    router.push("/auth");
  }, [router]);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      if (session.loading || !session.doesSessionExist) {
        return;
      }

      setProfileLoading(true);
      setProfileError(null);

      try {
        const response = await fetch("/api/me", {
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: ProfileResponse = await response.json();

        if (active) {
          setProfile(data);
        }
      } catch (error) {
        if (active) {
          setProfileError(error instanceof Error ? error.message : "Unknown error");
          setProfile(null);
        }
      } finally {
        if (active) {
          setProfileLoading(false);
        }
      }
    };

    void loadProfile();

    return () => {
      active = false;
    };
  }, [session.loading, session.doesSessionExist]);

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="text-sm text-gray-500 dark:text-gray-300">
          Signed in as <span className="font-semibold">{session.userId}</span>
        </div>
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <p className="max-w-[540px] text-center sm:text-left text-sm text-gray-500 dark:text-gray-300">
          SuperTokens is connected. This dashboard requires an active session
          and redirects anonymous users to the login flow under <code>/auth</code>.
        </p>
        <div className="w-full max-w-[540px] rounded-xl border border-black/[.08] dark:border-white/[.145] bg-white/70 dark:bg-black/40 p-4 shadow-sm backdrop-blur">
          <h2 className="text-base font-semibold mb-2 text-gray-900 dark:text-gray-100">
            Profile snapshot
          </h2>
          {profileLoading && (
            <p className="text-sm text-gray-500 dark:text-gray-300">Fetching profile...</p>
          )}
          {!profileLoading && profileError && (
            <p className="text-sm text-red-500">Unable to load profile: {profileError}</p>
          )}
          {!profileLoading && !profileError && profile && (
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100">User ID:</span>{" "}
                <code className="rounded bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5">
                  {profile.userId}
                </code>
              </div>
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100">Email:</span>{" "}
                {profile.email ?? "Not available"}
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer text-gray-900 dark:text-gray-100">
                  Access token payload
                </summary>
                <pre className="mt-2 max-h-48 overflow-auto rounded bg-black/[.05] dark:bg-white/[.06] p-3 text-xs text-left">
{JSON.stringify(profile.payload, null, 2)}
                </pre>
              </details>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
        >
          Sign out
        </button>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center text-sm text-gray-500 dark:text-gray-300">
        <span>Manage your session securely with SuperTokens.</span>
      </footer>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <SessionAuth requireAuth>
      <DashboardContent />
    </SessionAuth>
  );
}
