import { createAuthClient } from "better-auth/react";

// Use the current site origin so auth works on localhost, previews and production.
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession, updateUser } = authClient;
