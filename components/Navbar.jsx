"use client";

import { useState } from "react";
import { Aperture, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Explore Studios", href: "/explore-studios" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About Us", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between gap-6 px-6 sm:px-10 lg:h-[72px]">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#111827] text-white">
            <Aperture className="size-4.5" strokeWidth={2.25} />
          </span>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            FrameHub
          </span>
          <span className="hidden rounded-md bg-[#eef0ff] px-2 py-1 text-[10px] font-bold tracking-[0.12em] text-[#4f46e5] uppercase sm:inline">
            Marketplace
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "rounded-lg bg-[#eef0ff] px-3.5 py-2 text-sm font-semibold text-[#4f46e5]"
                  : "rounded-lg px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
              }
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="#sign-in"
            className="inline-flex h-9 items-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
          >
            Sign in
          </a>
          <a
            href="#sign-up"
            className="inline-flex h-9 items-center rounded-lg bg-[#4f46e5] px-4 text-sm font-semibold text-white shadow-sm shadow-[#4f46e5]/25 transition-colors hover:bg-[#4338ca]"
          >
            Sign up
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-black/5 bg-white px-6 pb-4 pt-2 lg:hidden">
          {navLinks.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={
                active
                  ? "block rounded-lg bg-[#eef0ff] px-3 py-2.5 text-sm font-semibold text-[#4f46e5]"
                  : "block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              }
            >
              {label}
            </a>
          ))}

          <div className="mt-3 flex flex-col gap-2 border-t border-black/5 pt-3">
            <a
              href="#sign-in"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Sign in
            </a>
            <a
              href="#sign-up"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-[#4f46e5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4338ca]"
            >
              Sign up
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
