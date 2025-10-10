'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import SessionReact, {
  SessionAuth,
  useSessionContext,
} from "supertokens-auth-react/recipe/session";

function DashboardContent() {
  const router = useRouter();
  const session = useSessionContext();

  const handleSignOut = useCallback(async () => {
    await SessionReact.signOut();
    router.push("/auth");
  }, [router]);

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
