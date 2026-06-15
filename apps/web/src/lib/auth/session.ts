import "server-only";
import { auth } from "@/auth";
import { cookies } from "next/headers";
import { getUserId } from "@/lib/user";

/**
 * Returns the canonical user identifier for the current request.
 * Authenticated users: Entra oid (stable across apps).
 * Guests: anonymous UUID from the learn-uid cookie.
 */
export async function getEffectiveUserId(): Promise<string | null> {
  const session = await auth();
  if (session?.user?.entraId) return session.user.entraId;
  const jar = await cookies();
  return getUserId(jar);
}
