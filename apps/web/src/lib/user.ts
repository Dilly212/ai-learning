import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { randomUUID } from "crypto";

export const USER_COOKIE = "learn-uid";

export function getUserId(cookies: ReadonlyRequestCookies): string {
  return cookies.get(USER_COOKIE)?.value ?? randomUUID();
}
