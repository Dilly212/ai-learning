import { PublicClientApplication, type Configuration } from "@azure/msal-browser";

const msalConfig: Configuration = {
  auth: {
    clientId:    process.env.NEXT_PUBLIC_AZURE_CLIENT_ID!,
    authority:   `https://login.microsoftonline.com/${process.env.NEXT_PUBLIC_AZURE_TENANT_ID}`,
    redirectUri: typeof window !== "undefined"
      ? `${window.location.origin}/auth/redirect`
      : "http://localhost:3000/auth/redirect",
  },
  cache: { cacheLocation: "sessionStorage" },
};

let _instance: PublicClientApplication | null = null;

export async function getMsalInstance(): Promise<PublicClientApplication> {
  if (!_instance) {
    _instance = new PublicClientApplication(msalConfig);
    await _instance.initialize();
  }
  return _instance;
}

export const LOGIN_SCOPES = ["openid", "profile", "email", "User.Read"];
