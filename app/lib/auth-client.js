import { createAuthClient } from "better-auth/react"
import { jwtClient } from "better-auth/client/plugins"

// Same-origin by default — better-auth's handler is mounted at /api/auth/* in
// this app (the Next.js server), NOT on the backend API at :5000. Never point
// this at NEXT_PUBLIC_APP_URL: that's the backend, which has no /api/auth/*
// routes, and every sign-in/sign-up/session/token call would 404.
export const authClient = createAuthClient({
  plugins: [jwtClient()],
})

export const { signIn, signUp, signOut, useSession } = authClient
