import Link from "next/link";
import Image from "next/image";
import { auth } from "@/auth";
import NavLinks from "@/components/NavLinks";
import MobileMenu from "@/components/MobileMenu";
import ThemeToggle from "@/components/ThemeToggle";

export default async function Nav() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="relative border-b border-surface bg-background">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4">
        <Link href="/" className="text-sm font-semibold text-foreground">
          Learn
        </Link>
        <NavLinks />
        <MobileMenu />
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Link
              href="/profile"
              className="flex items-center gap-2 rounded px-2 py-1 text-sm text-foreground/70 transition-colors hover:bg-surface hover:text-foreground"
            >
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name ?? "User"}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
                  {(user.name ?? user.email ?? "?")[0].toUpperCase()}
                </span>
              )}
              <span className="hidden sm:inline">{user.name ?? user.email}</span>
            </Link>
          ) : (
            <Link
              href="/auth/signin"
              className="rounded px-3 py-1.5 text-sm text-foreground/60 transition-colors hover:bg-surface hover:text-foreground"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
