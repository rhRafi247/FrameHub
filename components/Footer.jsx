"use client";

import { useState } from "react";
import { Aperture, Calendar, Camera, Hash, Video } from "lucide-react";

const linkColumns = [
  {
    title: "Curated Spaces",
    links: [
      "Photo Studios",
      "Sound Stages",
      "Podcast Rooms",
      "Music Suites",
      "Art Lofts",
    ],
  },
  {
    title: "Platform",
    links: [
      "Trust & Safety",
      "$1M Host Guarantee",
      "Community Guild",
      "Cancellation Policy",
      "Production Guides",
    ],
  },
];

const socials = [
  { icon: Hash, label: "Community" },
  { icon: Camera, label: "Instagram" },
  { icon: Video, label: "YouTube" },
  { icon: Calendar, label: "Events" },
];

const legalLinks = ["Privacy", "Terms", "Sitemap"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="bg-[#f7f8fe]">
      <div className="mx-auto w-full max-w-[1360px] px-6 py-16 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
          {/* Brand + newsletter */}
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-[#111827] text-white">
                <Aperture className="size-4.5" strokeWidth={2.25} />
              </span>
              <span className="text-lg font-bold tracking-tight text-gray-900">
                FrameHub
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-gray-600">
              The premier peer-to-peer marketplace engineered for creators,
              cinematographers, and experiential producers to discover and book
              architectural production spaces.
            </p>

            <p className="mt-8 text-sm font-bold text-gray-900">
              Join our creator dispatch
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-3 flex max-w-md items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSubscribed(false);
                }}
                placeholder="Enter your production email"
                aria-label="Email address"
                className="h-11 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#4f46e5] focus:outline-none focus:ring-2 focus:ring-[#4f46e5]/20"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-lg bg-[#4f46e5] px-5 text-sm font-bold text-white transition-colors hover:bg-[#4338ca]"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p
                role="status"
                className="mt-2 text-xs font-semibold text-[#4f46e5]"
              >
                You&apos;re on the list — see you in the next dispatch.
              </p>
            )}
          </div>

          {/* Link columns */}
          {linkColumns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h3 className="text-[13px] font-bold tracking-[0.08em] text-gray-900 uppercase">
                {title}
              </h3>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-600 transition-colors hover:text-[#4f46e5]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Connect */}
          <div>
            <h3 className="text-[13px] font-bold tracking-[0.08em] text-gray-900 uppercase">
              Connect
            </h3>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-lg border border-black/5 bg-white text-gray-700 transition-colors hover:bg-[#eef0ff] hover:text-[#4f46e5]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <p className="mt-5 text-sm text-gray-600">
              Global Studio Hotline:
              <br />
              <a
                href="tel:+18005567763"
                className="font-semibold text-gray-900 transition-colors hover:text-[#4f46e5]"
              >
                +1 (800) 556-PROD
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-gray-200/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            © 2026 FrameHub Technologies Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-gray-500 transition-colors hover:text-gray-900"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
