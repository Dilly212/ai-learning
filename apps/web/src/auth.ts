import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtVerify, createRemoteJWKSet } from "jose";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { resolveRole } from "@/lib/auth/roles";

const tenantId  = process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID!;
const clientId  = process.env.AUTH_MICROSOFT_ENTRA_ID_ID!;

// Remote JWKS — cached automatically by jose after first fetch
const JWKS = createRemoteJWKSet(
  new URL(`https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`)
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: { idToken: { type: "text" } },
      async authorize(credentials) {
        const idToken = (credentials as { idToken?: string }).idToken;
        if (!idToken) return null;

        // Validate the MSAL-issued ID token against Entra's public keys
        const { payload } = await jwtVerify(idToken, JWKS, {
          issuer:   `https://login.microsoftonline.com/${tenantId}/v2.0`,
          audience: clientId,
        });

        const entraId = payload.oid as string | undefined;
        const email   = (payload.preferred_username ?? payload.email) as string | undefined;
        const name    = (payload.name ?? email) as string;

        if (!entraId || !email) return null;

        await connectDB();
        const role = resolveRole(email);
        await User.findOneAndUpdate(
          { entraId },
          { $set: { email, displayName: name, lastSeenAt: new Date() }, $setOnInsert: { role } },
          { upsert: true }
        );

        return { id: entraId, email, name };
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      // `user` is only present on the initial sign-in call
      if (user?.id) token.entraId = user.id;
      return token;
    },

    async session({ session, token }) {
      if (token.entraId) {
        session.user.entraId = token.entraId as string;
        await connectDB();
        const dbUser = await User.findOne({ entraId: token.entraId }).lean();
        if (dbUser) session.user.role = dbUser.role;
      }
      return session;
    },
  },
});
