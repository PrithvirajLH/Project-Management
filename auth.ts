import NextAuth from "next-auth";
import AzureADProvider from "next-auth/providers/azure-ad";

const tenantId = process.env.AZURE_AD_TENANT_ID;

if (!tenantId) {
  throw new Error("AZURE_AD_TENANT_ID is required");
}

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [
    AzureADProvider({
      clientId: process.env.AZURE_AD_CLIENT_ID,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET,
      issuer: `https://login.microsoftonline.com/${tenantId}/v2.0`,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
});


