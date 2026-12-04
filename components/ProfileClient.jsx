"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Camera,
  Compass,
  KeyRound,
  LogOut,
  Mail,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react"

import { authClient, signOut } from "@/app/lib/auth-client"

const inputBase =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-shadow focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20 focus:outline-none"

const labelBase = "flex items-center gap-1 text-sm font-bold text-gray-900"

function formatMemberSince(createdAt) {
  if (!createdAt) return "—"
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
}

export default function ProfileClient({ user, studioCount, bookingCount }) {
  const router = useRouter()

  const [name, setName] = useState(user.name)
  const [image, setImage] = useState(user.image)
  const [failedImageSrc, setFailedImageSrc] = useState(null)
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMsg, setProfileMsg] = useState(null)

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [savingPassword, setSavingPassword] = useState(false)
  const [passwordMsg, setPasswordMsg] = useState(null)

  const [signingOut, setSigningOut] = useState(false)

  const showImage = Boolean(image && failedImageSrc !== image)
  const initial = (user.name || user.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase()

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setProfileMsg(null)

    const trimmedName = name.trim()
    if (trimmedName.length < 2) {
      setProfileMsg({
        type: "error",
        text: "Please enter your full name (at least 2 characters).",
      })
      return
    }

    setSavingProfile(true)
    try {
      const { error } = await authClient.updateUser({
        name: trimmedName,
        image: image.trim() || null,
      })
      if (error) {
        setProfileMsg({
          type: "error",
          text: error.message ?? "Could not update your profile.",
        })
        return
      }
      setProfileMsg({ type: "success", text: "Profile updated successfully." })
      router.refresh()
    } catch {
      setProfileMsg({
        type: "error",
        text: "Something went wrong while saving your profile.",
      })
    } finally {
      setSavingProfile(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setPasswordMsg(null)

    if (newPassword.length < 8) {
      setPasswordMsg({
        type: "error",
        text: "New password must be at least 8 characters.",
      })
      return
    }

    setSavingPassword(true)
    try {
      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
      })
      if (error) {
        setPasswordMsg({
          type: "error",
          text: error.message ?? "Could not change your password.",
        })
        return
      }
      setPasswordMsg({
        type: "success",
        text: "Password changed successfully.",
      })
      setCurrentPassword("")
      setNewPassword("")
    } catch {
      setPasswordMsg({
        type: "error",
        text: "Something went wrong while changing your password.",
      })
    } finally {
      setSavingPassword(false)
    }
  }

  const handleSignOut = async () => {
    setSigningOut(true)
    await signOut()
    router.push("/")
    router.refresh()
  }

  const stats = [
    {
      label: "Studios Listed",
      value: studioCount === null ? "—" : studioCount,
      icon: Building2,
      hint: "Spaces you host",
    },
    {
      label: "Bookings Made",
      value: bookingCount === null ? "—" : bookingCount,
      icon: CalendarDays,
      hint: "Studios you've booked",
    },
    {
      label: "Member Since",
      value: formatMemberSince(user.createdAt),
      icon: ShieldCheck,
      hint: user.emailVerified ? "Email verified" : "Email not verified",
    },
  ]

  const quickLinks = [
    { label: "My Studio", href: "/my-studio", icon: Building2 },
    { label: "Booking List", href: "/booking-list", icon: CalendarDays },
    { label: "Explore Studios", href: "/explore-studios", icon: Compass },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-200/80 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#4f46e5] uppercase">
            Your Account
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#161b2e] sm:text-4xl">
            Profile
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your personal details, photo, and account security.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
        >
          <LogOut className="size-4" />
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Sidebar — identity card */}
        <aside className="h-fit rounded-2xl border border-black/5 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              {showImage ? (
                // User photo URLs can come from any host not listed in next.config.ts.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={image}
                  alt={user.name || "User avatar"}
                  onError={() => setFailedImageSrc(image)}
                  className="size-20 rounded-full border border-gray-200 object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-20 items-center justify-center rounded-full bg-[#eef0ff] text-2xl font-bold text-[#4f46e5]"
                >
                  {initial}
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#4f46e5] text-white"
              >
                <Camera className="size-3.5" />
              </span>
            </div>

            <h2 className="mt-4 text-lg font-bold text-[#161b2e]">
              {user.name || "FrameHub user"}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
              <Mail className="size-3.5 shrink-0 text-gray-400" />
              <span className="truncate">{user.email}</span>
            </p>

            <span
              className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                user.emailVerified
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-amber-50 text-amber-600"
              }`}
            >
              <BadgeCheck className="size-3.5" />
              {user.emailVerified ? "Verified account" : "Unverified account"}
            </span>
          </div>

          <dl className="mt-6 grid gap-3 border-t border-gray-100 pt-5 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-gray-500">Member since</dt>
              <dd className="font-semibold text-gray-800">
                {formatMemberSince(user.createdAt)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-gray-500">Studios listed</dt>
              <dd className="font-semibold text-gray-800">
                {studioCount === null ? "—" : studioCount}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-gray-500">Bookings made</dt>
              <dd className="font-semibold text-gray-800">
                {bookingCount === null ? "—" : bookingCount}
              </dd>
            </div>
          </dl>

          {/* Quick links */}
          <nav className="mt-5 grid gap-2 border-t border-gray-100 pt-5">
            {quickLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-[#eef0ff] hover:text-[#4f46e5]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition-colors group-hover:bg-white group-hover:text-[#4f46e5]">
                    <Icon className="size-4" />
                  </span>
                  {label}
                </span>
                <ArrowRight className="size-4 text-gray-300 transition-colors group-hover:text-[#4f46e5]" />
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main column */}
        <div className="grid gap-6">
          {/* Stats strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map(({ label, value, icon: Icon, hint }) => (
              <div
                key={label}
                className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#eef0ff] text-[#4f46e5]">
                    <Icon className="size-5" />
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                  {label}
                </p>
                <p className="mt-1 truncate text-2xl font-bold text-[#161b2e]">
                  {value}
                </p>
                <p className="mt-0.5 truncate text-xs text-gray-400">{hint}</p>
              </div>
            ))}
          </div>

          {/* Personal information */}
          <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#eef0ff] text-[#4f46e5]">
                <UserRound className="size-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#161b2e]">
                  Personal information
                </h2>
                <p className="text-sm text-gray-500">
                  This is how you appear across FrameHub.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelBase}>
                    Full name <span className="text-[#4f46e5]">*</span>
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Avery Chen"
                    className={`mt-2 ${inputBase}`}
                  />
                  <span className="mt-1.5 block text-xs text-gray-400">
                    Shown on your listings and bookings
                  </span>
                </label>

                <label className="block">
                  <span className={labelBase}>Email address</span>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className={`mt-2 ${inputBase} cursor-not-allowed bg-gray-50 text-gray-500`}
                  />
                  <span className="mt-1.5 block text-xs text-gray-400">
                    Contact support to change your email
                  </span>
                </label>
              </div>

              <label className="block">
                <span className={labelBase}>Profile photo URL</span>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className={`mt-2 ${inputBase}`}
                />
                <span className="mt-1.5 block text-xs text-gray-400">
                  Paste a direct link to your photo — leave empty to use your
                  initial instead
                </span>
              </label>

              {profileMsg && (
                <p
                  role="alert"
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    profileMsg.type === "success"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {profileMsg.text}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-6 text-sm font-semibold text-white shadow-md shadow-[#4f46e5]/20 transition-colors hover:bg-[#4338ca] disabled:opacity-60"
                >
                  <Save className="size-4" />
                  {savingProfile ? "Saving…" : "Save changes"}
                </button>
              </div>
            </form>
          </section>

          {/* Change password */}
          <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#eef0ff] text-[#4f46e5]">
                <KeyRound className="size-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#161b2e]">
                  Change password
                </h2>
                <p className="text-sm text-gray-500">
                  Use a strong password you don&apos;t reuse elsewhere.
                </p>
              </div>
            </div>

            <form onSubmit={handleChangePassword} className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelBase}>
                    Current password <span className="text-[#4f46e5]">*</span>
                  </span>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    required
                    className={`mt-2 ${inputBase}`}
                  />
                </label>

                <label className="block">
                  <span className={labelBase}>
                    New password <span className="text-[#4f46e5]">*</span>
                  </span>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    required
                    className={`mt-2 ${inputBase}`}
                  />
                </label>
              </div>

              {passwordMsg && (
                <p
                  role="alert"
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    passwordMsg.type === "success"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {passwordMsg.text}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-6 text-sm font-semibold text-white shadow-md shadow-[#4f46e5]/20 transition-colors hover:bg-[#4338ca] disabled:opacity-60"
                >
                  <KeyRound className="size-4" />
                  {savingPassword ? "Updating…" : "Update password"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
