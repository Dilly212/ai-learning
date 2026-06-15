import { Suspense } from "react";
import SignInButton from "@/components/SignInButton";

export const metadata = { title: "Sign In | Learn" };

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <h1 className="mb-2 text-2xl font-semibold text-foreground">Sign in to Learn</h1>
      <p className="mb-8 text-sm text-foreground/60">Use your Microsoft work account</p>
      {/* Suspense required because SignInButton reads useSearchParams() */}
      <Suspense>
        <SignInButton />
      </Suspense>
    </div>
  );
}
