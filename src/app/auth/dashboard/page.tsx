'use client';

import { useEffect, useRef, useState } from "react";

export default function DashboardAdminPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) {
      return;
    }

    const handleLoad = () => setIframeLoaded(true);
    iframe.addEventListener("load", handleLoad);

    return () => {
      iframe.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex flex-col">
      <header className="px-6 py-4 border-b border-black/[.08] dark:border-white/[.12] bg-white/80 dark:bg-black/60 backdrop-blur">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          SuperTokens Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Authenticate with your dashboard API key to manage users and sessions.
        </p>
      </header>
      <div className="flex-1">
        {!iframeLoaded && (
          <div className="flex h-32 items-center justify-center text-sm text-gray-500 dark:text-gray-300">
            Loading dashboard…
          </div>
        )}
        <iframe
          ref={iframeRef}
          title="SuperTokens Dashboard"
          src="/api/auth/dashboard"
          className="w-full h-[calc(100vh-96px)] border-none"
        />
      </div>
    </div>
  );
}
