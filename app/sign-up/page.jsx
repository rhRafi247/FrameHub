"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react"
import { Aperture, Check, Eye, EyeOff, Star, UserRound } from "lucide-react"
import { signUp, signIn } from "@/app/lib/auth-client"

const inputBase =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 transition-colors placeholder:text-gray-400 hover:border-gray-300 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20 data-[invalid=true]:border-red-500 data-[invalid=true]:focus:border-red-500 data-[invalid=true]:focus:ring-red-500/25 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600"

const perks = [
  "4,800+ vetted production spaces",
  "Book by the hour, day, or week",
  "List your space and start earning",
]

const stats = [
  { value: "4,800+", label: "Vetted spaces" },
  { value: "120+", label: "Cities" },
  { value: "4.9", label: "Avg. rating", star: true },
]

export default function RegisterPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [photoUrl, setPhotoUrl] = useState("")
  const [photoFailed, setPhotoFailed] = useState(false)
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
      setErrorMsg(
        error.message ?? "Could not create an account — please try again."
      )
      return
    }
    router.push("/")
  }

  const handleReset = () => {
    setPhotoUrl("")
    setPhotoFailed(false)
    setErrorMsg("")
  }

  const previewUrl = /^https?:\/\/.+/i.test(photoUrl) ? photoUrl : ""

  const handleGoogle = async () => {
    setErrorMsg("")
    const { error } = await signIn.social({
      provider: "google",
    })
    if (error) {
      setErrorMsg(error.message ?? "Google sign-up failed — check the OAuth configuration.")
    }
  }

  const handleGithub = async () => {
    setErrorMsg("")
    const { error } = await signIn.social({
      provider: "github",
    })
    if (error) {
      setErrorMsg(error.message ?? "GitHub sign-up failed — check the OAuth configuration.")
    }
  }

  return (
    <section className="min-h-[calc(100vh-72px)] bg-[#f7f8fe] dark:bg-zinc-950">
      <div className="flex min-h-[calc(100vh-72px)] flex-col lg:flex-row">
        {/* Branded hero panel */}
        <div className="relative isolate overflow-hidden bg-[#05070f] px-6 py-10 text-white sm:px-10 lg:flex lg:w-[46%] lg:flex-col lg:justify-between lg:px-12 lg:py-14 xl:px-16">
          {/* Background photo */}
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-[#05070f] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=1600')",
            }}
          />
          {/* Legibility overlays */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-b from-[#05070f]/95 via-[#05070f]/85 to-[#05070f]/70 lg:bg-gradient-to-r lg:from-[#05070f] lg:via-[#05070f]/90 lg:to-[#05070f]/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05070f] via-transparent to-[#05070f]/40"
          />
          <div
            aria-hidden
            className="absolute -top-28 -left-24 -z-10 size-80 rounded-full bg-[#4f46e5]/30 blur-3xl"
          />

          {/* Logo lockup */}
          <Link
            href="/"
            className="relative inline-flex w-fit items-center gap-2.5"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#4f46e5] shadow-lg shadow-[#4f46e5]/40">
              <Aperture className="size-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">FrameHub</span>
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white/70 uppercase backdrop-blur-sm">
              Studios
            </span>
          </Link>

          {/* Copy */}
          <div className="relative mt-10 lg:mt-0">
            <p className="text-xs font-bold tracking-[0.16em] text-[#a5b4fc] uppercase">
              For creators & hosts
            </p>
            <h2 className="mt-4 max-w-xl text-3xl leading-[1.08] font-bold tracking-tight text-balance sm:text-4xl xl:text-[44px]">
              Join thousands of creators booking & hosting studios
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              Discover soundstages, photo studios and LED volumes ready for your
              next shoot — or list your own space and start earning.
            </p>
            <ul className="mt-7 grid gap-3.5">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-3 text-sm text-white/85"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#4f46e5]">
                    <Check className="size-3 text-white" strokeWidth={3} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div className="relative mt-10 hidden border-t border-white/10 pt-6 lg:block">
            <div className="flex gap-10">
              {stats.map(({ value, label, star }) => (
                <div key={label}>
                  <p className="flex items-center gap-1.5 text-xl font-bold">
                    {star && (
                      <Star className="size-4 fill-[#f7b500] text-[#f7b500]" />
                    )}
                    {value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold tracking-wider text-white/45 uppercase">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sign up form */}
        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="w-full max-w-[440px] rounded-2xl border border-black/5 bg-white p-6 shadow-xl shadow-indigo-500/5 sm:p-9 dark:border-zinc-800 dark:bg-zinc-900">
            {/* Header */}
            <div className="mb-7">
              <p className="text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
                Get started
              </p>
              <h1 className="mt-3 text-[26px] leading-tight font-bold tracking-tight text-[#161b2e] sm:text-3xl dark:text-white">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
                Fill in your details — it only takes a minute.
              </p>
            </div>

            {/* Registration Form */}
            <Form
              className="flex w-full flex-col gap-4"
              onSubmit={handleSubmit}
              onReset={handleReset}
            >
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
                <Label className="text-sm font-semibold text-gray-900 dark:text-zinc-200">
                  Full Name
                </Label>
                <Input placeholder="John Doe" className={inputBase} />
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
                <Label className="text-sm font-semibold text-gray-900 dark:text-zinc-200">
                  Email Address
                </Label>
                <Input placeholder="john@example.com" className={inputBase} />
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
                <Label className="text-sm font-semibold text-gray-900 dark:text-zinc-200">
                  Photo URL
                </Label>
                <Input
                  placeholder="https://i.ibb.co/example/avatar.jpg"
                  className={inputBase}
                  onChange={(e) => {
                    setPhotoUrl(e.target.value)
                    setPhotoFailed(false)
                  }}
                />
                {/* Live avatar preview */}
                {previewUrl && (
                  <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#f7f8fe] p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
                    {!photoFailed ? (
                      <Image
                        unoptimized
                        src={previewUrl}
                        alt="Profile photo preview"
                        width={44}
                        height={44}
                        className="size-11 shrink-0 rounded-full object-cover"
                        onError={() => setPhotoFailed(true)}
                      />
                    ) : (
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#eef0ff] text-[#4f46e5] dark:bg-[#4f46e5]/15">
                        <UserRound className="size-5" />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-700 dark:text-zinc-300">
                        Profile photo preview
                      </p>
                      <p className="truncate text-[11px] text-gray-400 dark:text-zinc-500">
                        {photoFailed
                          ? "Couldn't load that image — double-check the URL"
                          : "This is how you'll appear on FrameHub"}
                      </p>
                    </div>
                  </div>
                )}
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
                <Label className="text-sm font-semibold text-gray-900 dark:text-zinc-200">
                  Password
                </Label>
                <div className="relative flex w-full items-center">
                  <Input
                    placeholder="Create a strong password"
                    className={`${inputBase} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setIsVisible(!isVisible)}
                    aria-label="Toggle password visibility"
                    className="absolute right-2.5 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
                  >
                    {isVisible ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                <Description>
                  At least 8 characters, including 1 uppercase & 1 lowercase
                  letter
                </Description>
                <FieldError />
              </TextField>

              {/* Server / auth error */}
              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                >
                  {errorMsg}
                </p>
              )}

              {/* Submit & Reset Buttons */}
              <div className="mt-1 flex gap-3">
                <Button
                  type="submit"
                  className="h-11 flex-1 rounded-xl bg-[#4f46e5] font-semibold text-white shadow-lg shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
                >
                  Create account
                </Button>
                <Button
                  type="reset"
                  variant="outline"
                  className="h-11 shrink-0 rounded-xl border-gray-200 px-5 font-semibold text-gray-600 hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Reset
                </Button>
              </div>
            </Form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200 dark:bg-zinc-800" />
              <span className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-gray-200 dark:bg-zinc-800" />
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                onClick={handleGoogle}
                variant="outline"
                className="h-11 gap-2.5 rounded-xl border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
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
                onClick={handleGithub}
                variant="outline"
                className="h-11 gap-2.5 rounded-xl border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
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
                className="font-semibold text-[#4f46e5] transition-colors hover:text-[#4338ca] hover:underline"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
