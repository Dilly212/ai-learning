"use client";

// This page is the popup redirectUri for MSAL's loginPopup() flow.
// It does NOT need to initialize MSAL — the parent window polls this
// popup's URL for the auth code hash and handles the token exchange itself.
// Just render something minimal so the page is stable when the parent reads it.
export default function AuthRedirectPage() {
  return (
    <div className="flex items-center justify-center py-24 text-sm text-foreground/50">
      Completing sign-in…
    </div>
  );
}
