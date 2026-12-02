"use client"
import { signUp } from "@/app/lib/auth-client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react"
import { Aperture, Eye, EyeOff } from "lucide-react"

export default function RegisterPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg("")
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    const { error } = await signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      image: data.photoUrl,
      callbackURL: "/",
    })
    if (error) {
      setErrorMsg(error.message ?? "Could not create an account — please try again.")
      return
    }
    router.push("/")
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#f7f8fe] px-4 py-12 dark:bg-zinc-950">
      <div className="w-full max-w-md rounded-2xl border border-gray-200/80 bg-white p-8 shadow-xl shadow-indigo-500/5 dark:border-zinc-800 dark:bg-zinc-900">
        {/* Header & Branding */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#4f46e5] text-white">
              <Aperture className="size-5" />
            </span>
            FrameHub
          </Link>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Create an account
          </h1>
          <p className="mt-1.5 text-sm text-gray-500 dark:text-zinc-400">
            Join thousands of creators booking & hosting studios
          </p>
        </div>

        {/* Registration Form */}
        <Form className="flex w-full flex-col gap-4" onSubmit={handleSubmit}>
          {/* Name Field */}
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.trim().length < 3) {
                return "Name must be at least 3 characters"
              }
              return null
            }}
          >
            <Label>Full Name</Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>

          {/* Email Field */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address"
              }
              return null
            }}
          >
            <Label>Email Address</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>

          {/* Photo URL Field */}
          <TextField
            isRequired
            name="photoUrl"
            type="url"
            validate={(value) => {
              if (!value) {
                return "Photo URL is required"
              }
              if (!/^https?:\/\/.+/i.test(value)) {
                return "Please enter a valid URL starting with http:// or https://"
              }
              return null
            }}
          >
            <Label>Photo URL</Label>
            <Input placeholder="https://i.ibb.co/example/avatar.jpg" />
            <FieldError />
          </TextField>

          {/* Password Field */}
          <TextField
            isRequired
            name="password"
            type={isVisible ? "text" : "password"}
            validate={(value) => {
              // better-auth's server default rejects passwords under 8 chars
              if (value.length < 8) {
                return "Password must be at least 8 characters"
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter"
              }
              if (!/[a-z]/.test(value)) {
                return "Password must contain at least one lowercase letter"
              }
              return null
            }}
          >
            <Label>Password</Label>
            <div className="relative flex w-full items-center">
              <Input
                placeholder="Create a strong password"
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setIsVisible(!isVisible)}
                aria-label="Toggle password visibility"
                className="absolute right-3 text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-zinc-300"
              >
                {isVisible ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            <Description>
              At least 8 characters, including 1 uppercase & 1 lowercase letter
            </Description>
            <FieldError />
          </TextField>

          {/* Server / auth error */}
          {errorMsg && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              {errorMsg}
            </p>
          )}

          {/* Submit & Reset Buttons */}
          <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
            <Button
              type="submit"
              className="w-full bg-[#4f46e5] font-semibold text-white hover:bg-[#4338ca]"
            >
              Register
            </Button>
            <Button type="reset" variant="secondary" className="sm:w-auto">
              Reset
            </Button>
          </div>
        </Form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200 dark:bg-zinc-800" />
          <span className="text-xs font-medium tracking-wider text-gray-400 uppercase">
            Or continue with
          </span>
          <div className="h-px flex-1 bg-gray-200 dark:bg-zinc-800" />
        </div>

        {/* Social Login Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            className="flex w-full items-center justify-center gap-2 font-medium"
          >
            <svg className="size-4" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Google
          </Button>

          <Button
            type="button"
            variant="outline"
            className="flex w-full items-center justify-center gap-2 font-medium"
          >
            <svg className="size-4 fill-current" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            GitHub
          </Button>
        </div>

        {/* Footer Link */}
        <p className="mt-6 text-center text-sm text-gray-600 dark:text-zinc-400">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-[#4f46e5] hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </section>
  )
}
