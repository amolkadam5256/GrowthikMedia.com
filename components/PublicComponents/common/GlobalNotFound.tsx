"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Home, Mail } from "lucide-react";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaWhatsapp,
  FaPinterest,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CONTACT_INFO } from "@/constants/contact";
import { trackEvent } from "@/lib/analytics";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const readableFont =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export default function GlobalNotFound() {
  useEffect(() => {
    trackEvent("404_error", {
      page_path:
        typeof window !== "undefined" ? window.location.pathname : "unknown",
      referrer: typeof document !== "undefined" ? document.referrer : "none",
    });
  }, []);

  return (
    <div
      className="min-h-screen bg-white dark:bg-(--color-dark) text-(--color-dark) dark:text-white relative overflow-hidden transition-colors duration-500 font-sans"
      style={{ fontFamily: readableFont, wordSpacing: "0.08em" }}
    >
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8 md:px-6 md:py-16">
        <PageArt name="lost" priority className="mb-6 max-w-md!" />

        <div className="text-center mb-12 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-(--color-primary)">
            This page is missing
          </h1>
          <p className="text-lg md:text-xl text-(--color-neutral) leading-relaxed">
            The address may be wrong or the page may have moved. Start from
            the homepage or pick a page below.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <Link
            href="/"
            className="group flex items-center gap-2 px-8 py-4 bg-(--color-primary) text-white font-semibold rounded-full shadow-lg hover:shadow-2xl hover:shadow-(--color-primary)/30 transition-all duration-300 hover:scale-105"
          >
            <Home className="w-5 h-5" />
            Back to Home
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact/"
            className="group flex items-center gap-2 px-8 py-4 border-2 border-(--color-primary) text-(--color-dark) dark:text-white font-semibold rounded-full hover:bg-(--color-primary) hover:text-white transition-all duration-300 hover:scale-105"
          >
            <Mail className="w-5 h-5" />
            Contact Us
          </Link>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 justify-center mb-16 text-sm font-semibold text-(--color-neutral)">
          <Link href="/about/" className="hover:text-(--color-primary) transition-colors">
            About
          </Link>
          <Link href="/services/" className="hover:text-(--color-primary) transition-colors">
            Services
          </Link>
          <Link href="/portfolio/" className="hover:text-(--color-primary) transition-colors">
            Portfolio
          </Link>
          <Link href="/blog/" className="hover:text-(--color-primary) transition-colors">
            Blog
          </Link>
          <Link href="/audit/" className="hover:text-(--color-primary) transition-colors">
            Free Audit
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          <span className="text-(--color-dark) dark:text-white font-bold">
            Connect with us:
          </span>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              {
                Icon: FaInstagram,
                url: CONTACT_INFO.social.instagram,
                label: "Instagram",
              },
              {
                Icon: FaFacebook,
                url: CONTACT_INFO.social.facebook,
                label: "Facebook",
              },
              {
                Icon: FaLinkedin,
                url: CONTACT_INFO.social.linkedin,
                label: "LinkedIn",
              },
              {
                Icon: FaYoutube,
                url: CONTACT_INFO.social.youtube,
                label: "YouTube",
              },
              {
                Icon: FaXTwitter,
                url: CONTACT_INFO.social.twitter,
                label: "Twitter (X)",
              },
              {
                Icon: FaWhatsapp,
                url: CONTACT_INFO.social.whatsapp,
                label: "WhatsApp",
              },
              {
                Icon: FaPinterest,
                url: CONTACT_INFO.social.pinterest,
                label: "Pinterest",
              },
            ].map(({ Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-(--color-primary) rounded-full hover:shadow-lg hover:shadow-(--color-primary)/30 transition-all duration-300 hover:scale-110"
                aria-label={label}
              >
                <Icon className="w-5 h-5 text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
