import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// Same-origin by default — the handler is mounted at /api/auth/* in this app.
// Don't pass process.env.BETTER_AUTH_URL here: it has no NEXT_PUBLIC_ prefix,
// so it's undefined in the browser bundle anyway.
export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL:
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window !== "undefined"
      ? window.location.origin
      : process.env.BETTER_AUTH_URL || "http://localhost:3000"),
  plugins: [jwtClient()],
});

// export const { signIn, signUp, signOut, useSession } = createAuthClient();
export const { signIn, signUp, signOut, useSession } = authClient;
