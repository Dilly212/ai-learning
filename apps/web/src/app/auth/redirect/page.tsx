"use client";

import { useEffect } from "react";
import { getMsalInstance } from "@/lib/auth/msal-config";

export default function AuthRedirectPage() {
  useEffect(() => {
    getMsalInstance()
      .then((instance) => instance.handleRedirectPromise())
      .catch(console.error);
  }, []);

  return (
    <div className="flex items-center justify-center py-24 text-sm text-foreground/50">
      Completing sign-in…
    </div>
  );
}
