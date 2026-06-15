import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      entraId?: string;
      role?: "user" | "admin";
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    entraId?: string;
  }
}
