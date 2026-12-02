import { createAuthClient } from "better-auth/react"

// Same-origin by default — the handler is mounted at /api/auth/* in this app.
// Don't pass process.env.BETTER_AUTH_URL here: it has no NEXT_PUBLIC_ prefix,
// so it's undefined in the browser bundle anyway.
export const { signIn, signUp, signOut, useSession } = createAuthClient()
