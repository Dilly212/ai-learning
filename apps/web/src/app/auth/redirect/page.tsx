"use client";

import { useEffect } from "react";
import { broadcastResponseToMainFrame } from "@azure/msal-browser/redirect-bridge";

export default function AuthRedirectPage() {
  useEffect(() => {
    broadcastResponseToMainFrame().catch(() => {
      // No auth payload in URL — page visited directly, not as popup target
    });
  }, []);

  return (
    <div className="flex items-center justify-center py-24 text-sm text-foreground/50">
      Completing sign-in…
    </div>
  );
}
