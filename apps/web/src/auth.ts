import NextAuth from "next-auth";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import type { MicrosoftEntraIDProfile } from "next-auth/providers/microsoft-entra-id";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { resolveRole } from "@/lib/auth/roles";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    MicrosoftEntraID({
      clientId:     process.env.AUTH_MICROSOFT_ENTRA_ID_ID!,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET!,
      // Restrict sign-in to the configured tenant (single-tenant mode).
      // Falls back to /common/ if TENANT_ID is not set.
      issuer: process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID
        ? `https://login.microsoftonline.com/${process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID}/v2.0`
        : undefined,
    }),
  ],
  callbacks: {
    async signIn({ user, profile }) {
      // oid is the stable Entra object ID — preferred over sub (which is per-app)
      const entraProfile = profile as MicrosoftEntraIDProfile | undefined;
      const entraId = entraProfile?.oid ?? user.id;
      if (!entraId || !user.email) return false;

      const email = user.email;
      const displayName = user.name ?? email;

      await connectDB();
      const role = resolveRole(email);

      await User.findOneAndUpdate(
        { entraId },
        {
          $set:      { email, displayName, lastSeenAt: new Date() },
          $setOnInsert: { role },
        },
        { upsert: true }
      );

      return true;
    },

    async jwt({ token, profile }) {
      const entraProfile = profile as MicrosoftEntraIDProfile | undefined;
      if (entraProfile?.oid) token.entraId = entraProfile.oid;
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
