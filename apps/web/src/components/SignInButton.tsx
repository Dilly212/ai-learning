"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { getMsalInstance, LOGIN_SCOPES } from "@/lib/auth/msal-config";
import { Button } from "@/components/ui";

export default function SignInButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";

  async function handleSignIn() {
    setLoading(true);
    setError(null);
    try {
      const msal = await getMsalInstance();
      const result = await msal.loginPopup({
        scopes: LOGIN_SCOPES,
        redirectUri: `${window.location.origin}/auth/redirect`,
      });

      const res = await signIn("credentials", {
        idToken: result.idToken,
        redirect: false,
      });

      if (res?.error) {
        setError("Sign-in failed. Please try again.");
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (e: unknown) {
      const code = (e as { errorCode?: string })?.errorCode;
      if (code !== "user_cancelled") {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={handleSignIn} disabled={loading} size="lg">
        {loading ? "Signing in…" : "Sign in with Microsoft"}
      </Button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
