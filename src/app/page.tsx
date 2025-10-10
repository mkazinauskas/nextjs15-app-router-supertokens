'use client';

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useSessionContext } from "supertokens-auth-react/recipe/session";

export default function Home() {
  const session = useSessionContext();
  const cta = useMemo(() => {
    if (session.loading) {
      return { href: "#", label: "Checking session...", disabled: true };
    }

    if (session.doesSessionExist) {
      return { href: "/dashboard", label: "Go to dashboard", disabled: false };
    }

    return { href: "/auth", label: "Sign in to continue", disabled: false };
  }, [session]);

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <h1 className="text-3xl font-semibold text-center sm:text-left">
          Next.js + SuperTokens starter
        </h1>
        <p className="max-w-[540px] text-center sm:text-left text-sm text-gray-500 dark:text-gray-300">
          Authenticate with SuperTokens, then explore the protected dashboard.
          Existing sessions jump straight to the dashboard, new visitors head to
          the sign-in flow.
        </p>
        <Link
          href={cta.href}
          aria-disabled={cta.disabled}
          className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
        >
          {cta.label}
        </Link>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center text-sm text-gray-500 dark:text-gray-300">
        <span>Secure session handling provided by SuperTokens.</span>
      </footer>
    </div>
  );
}
