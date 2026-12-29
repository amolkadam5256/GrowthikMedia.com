"use client";

import { useTheme } from "@/lib/theme";
import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  ArrowUp,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  ExternalLink,
  Youtube,
} from "lucide-react";
import NextImage from "next/image";
import Link from "next/link";
import {
  FiGlobe,
  FiCode,
  FiPenTool,
  FiLayers,
  FiHome,
  FiInfo,
  FiBookOpen,
  FiMail,
  FiShoppingCart,
} from "react-icons/fi";
import { images } from "@/app/assets/images/images";
import { CONTACT_INFO } from "@/constants/contact";
import FooterLinks from "@/components/PublicComponents/FooterLinks";

export default function Footer() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setMounted(true);

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Derive isDark only after hydration to avoid flash; before mount defaults
  // to false (light mode classes) which matches the server-rendered HTML.
  const isDark = mounted && resolvedTheme === "dark";
  const logoSrc = isDark ? images.WhiteLogo : images.BlackLogo;

  const resourceLinks = [
    { href: "/blog/seo/", label: "SEO Guides" },
    { href: "/blog/local-seo/", label: "Local SEO" },
    { href: "/blog/google-ads/", label: "Google Ads Guides" },
    { href: "/blog/ai-search/", label: "AI Search" },
    { href: "/blog/digital-marketing/", label: "Digital Marketing" },
  ];

  const quickLinks = [
    { href: "/", label: "Home", icon: FiHome },
    { href: "/about", label: "About", icon: FiInfo },
    { href: "/portfolio", label: "Portfolio", icon: FiLayers },
    { href: "/blog", label: "Insights", icon: FiBookOpen },
    { href: "/contact", label: "Contact", icon: FiMail },
  ];

  const topServices = [
    {
      href: "/services/social-media-marketing/",
      label: "Social Media Marketing",
      icon: FiGlobe,
    },
    {
      href: "/services/website-development/",
      label: "Website Development",
      icon: FiCode,
    },
    {
      href: "/services/seo/",
      label: "SEO Services",
      icon: FiGlobe,
    },
    {
      href: "/services/branding-consulting/",
      label: "Branding & Design",
      icon: FiPenTool,
    },
    {
      href: "/services/ecommerce-development/",
      label: "E-Commerce Solutions",
      icon: FiShoppingCart,
    },
    {
      href: "/services/ppc-google-ads/",
      label: "Google Ads agency",
      icon: FiGlobe,
    },
  ];

  return (
    <>
      <footer
        className={`transition-all duration-500 relative ${isDark
            ? "bg-[#0A0A0A] text-white"
            : "bg-white text-gray-900"
          }`}
      >
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D90B1C] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F22E52] rounded-full blur-3xl"></div>
        </div>

        {/* Newsletter Section with Enhanced Design */}
        <div
          className={`relative bg-[#D90B1C] transition-all duration-500`}
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            ></div>
          </div>

          <div className="max-w-7xl mx-auto  h-1 bg-(--bg-color) red-line-left"></div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-5 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Column - Spans 4 columns on large screens */}
            <div className="lg:col-span-4">
              <div className="mb-6">
                {/* Logo */}
                <div className="mb-4">
                  <div className="relative h-16 w-[280px] max-w-full  p-3">
                    <NextImage
                      src={logoSrc}
                      alt={`${CONTACT_INFO.companyName} logo`}
                      fill
                      sizes="280px"
                      className="object-contain justify-start p-2"
                    />
                  </div>
                </div>

                <p
                  className={`text-base leading-relaxed mb-6 ${isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                >
                  Helping Pune-based brands grow their online presence with
                  SEO, Google Ads and websites that actually work. No jargon,
                  just real results for local businesses.
                </p>

                {/* Contact Info */}
                <div className="space-y-3">
                  <a
                    href={`tel:${CONTACT_INFO.phone.primary}`}
                    className={`flex items-center gap-3 group ${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                      } transition-colors`}
                  >
                    <div
                      className={`p-2 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"
                        } group-hover:bg-[#D90B1C] transition-colors`}
                    >
                      <Phone className="w-4 h-4 group-hover:text-white" />
                    </div>
                    <span className="text-sm font-medium">
                      {CONTACT_INFO.phone.primary}
                    </span>
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email.info}`}
                    className={`flex items-center gap-3 group ${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                      } transition-colors`}
                  >
                    <div
                      className={`p-2 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"
                        } group-hover:bg-[#D90B1C] transition-colors`}
                    >
                      <Mail className="w-4 h-4 group-hover:text-white" />
                    </div>
                    <span className="text-sm font-medium break-all">
                      {CONTACT_INFO.email.info}
                    </span>
                  </a>
                  <div
                    className={`flex items-start gap-3 ${isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"
                        } mt-0.5`}
                    >
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-sm">{CONTACT_INFO.address.full}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links - Spans 2 columns */}
            <div className="lg:col-span-2">
              <h4 className="text-lg font-bold mb-6 relative inline-block">
                Quick Links
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D90B1C] rounded-full"></span>
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center gap-3 text-sm group ${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                        } transition-all hover:translate-x-1`}
                    >
                      <link.icon className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <h4 className="text-lg font-bold mt-8 mb-4 relative inline-block">
                Resources
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D90B1C] rounded-full"></span>
              </h4>
              <ul className="space-y-3">
                {resourceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center gap-3 text-sm group ${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                        } transition-all hover:translate-x-1`}
                    >
                      <FiBookOpen className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Top Services - Spans 3 columns */}
            <div className="lg:col-span-3">
              <h4 className="text-lg font-bold mb-6 relative inline-block">
                Our Services
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D90B1C] rounded-full"></span>
              </h4>
              <ul className="space-y-3">
                {topServices.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className={`flex items-center gap-3 text-sm group ${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                        } transition-all hover:translate-x-1`}
                    >
                      <service.icon className="w-4 h-4 opacity-60 group-hover:opacity-100 shrink-0" />
                      <span>{service.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Hours & CTA - Spans 3 columns */}
            <div className="lg:col-span-3">
              <h4 className="text-lg font-bold mb-6 relative inline-block">
                Business Hours
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D90B1C] rounded-full"></span>
              </h4>
              <div
                className={`space-y-3 text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-600"
                  }`}
              >
                <div className="flex justify-between items-center">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">
                    {CONTACT_INFO.workingHours.weekdays.split("|")[1].trim()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Saturday</span>
                  <span className="font-semibold">
                    {CONTACT_INFO.workingHours.saturday.split("|")[1].trim()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Sunday</span>
                  <span className="font-semibold text-[#D90B1C]">
                    {CONTACT_INFO.workingHours.sunday}
                  </span>
                </div>
              </div>

              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D90B1C] hover:bg-[#F22E52] text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105 group"
              >
                Get Started Today
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`border-t ${isDark ? "border-gray-800" : "border-gray-200"
            } relative z-10`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* SEO Paragraph */}
            <div
              className={`mb-8 pb-8 border-b ${isDark ? "border-gray-800" : "border-gray-200"}`}
            >
              <p
                className={`text-xs leading-relaxed text-justify ${isDark ? "text-gray-400" : "text-gray-600"}`}
              >
                <strong>Growthik Media</strong> is a results-focused{" "}
                <strong>Digital Marketing Agency in Pune</strong>. We help local
                businesses in Baner, Hinjewadi and across Pune grow through
                practical <strong>SEO Services in Pune</strong>, targeted Google
                Ads and high-performance Website Development. Whether you're a
                local startup or an established brand, we're here to help you
                reach more customers and improve your ROI with honest,
                data-backed strategies.
              </p>
            </div>

            {/* Main Bottom Content */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-4">
              {/* Copyright & Legal Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-sm">
                <span className={isDark ? "text-gray-700" : "text-gray-300"}>
                  •
                </span>
                <Link
                  href="/privacy-policy"
                  className={`${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                    } transition-colors`}
                >
                  Privacy Policy
                </Link>
                <span className={isDark ? "text-gray-700" : "text-gray-300"}>
                  •
                </span>
                <Link
                  href="/terms"
                  className={`${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                    } transition-colors`}
                >
                  Terms & Conditions
                </Link>
                <span className={isDark ? "text-gray-700" : "text-gray-300"}>
                  •
                </span>
                <Link
                  href="/refund-policy/"
                  className={`${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                    } transition-colors`}
                >
                  Refund Policy
                </Link>
                <span className={isDark ? "text-gray-700" : "text-gray-300"}>
                  •
                </span>
                <Link
                  href="/shipping-policy/"
                  className={`${isDark ? "hover:text-[#D90B1C]" : "hover:text-[#D90B1C]"
                    } transition-colors`}
                >
                  Shipping Policy
                </Link>
              </div>

              {/* Social Media */}
              <div className="flex items-center gap-4">
                <span
                  className={`text-sm font-medium ${isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                >
                  Follow Us
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={CONTACT_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-lg ${isDark
                        ? "bg-gray-800 hover:bg-[#D90B1C]"
                        : "bg-gray-100 hover:bg-[#D90B1C]"
                      } hover:text-white transition-all hover:scale-110 group`}
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-lg ${isDark
                        ? "bg-gray-800 hover:bg-[#D90B1C]"
                        : "bg-gray-100 hover:bg-[#D90B1C]"
                      } hover:text-white transition-all hover:scale-110 group`}
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-lg ${isDark
                        ? "bg-gray-800 hover:bg-[#D90B1C]"
                        : "bg-gray-100 hover:bg-[#D90B1C]"
                      } hover:text-white transition-all hover:scale-110 group`}
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-lg ${isDark
                        ? "bg-gray-800 hover:bg-[#D90B1C]"
                        : "bg-gray-100 hover:bg-[#D90B1C]"
                      } hover:text-white transition-all hover:scale-110 group`}
                    aria-label="Twitter/X"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-lg ${isDark
                        ? "bg-gray-800 hover:bg-[#D90B1C]"
                        : "bg-gray-100 hover:bg-[#D90B1C]"
                      } hover:text-white transition-all hover:scale-110 group`}
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Credit Line */}
            <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between text-center lg:text-right pt-4 border-t border-gray-200/50 dark:border-gray-800/50">
              <p className={isDark ? "text-gray-400" : "text-gray-600"}>
                © {new Date().getFullYear()} {CONTACT_INFO.companyName}. All
                rights reserved
              </p>
              <p
                className={`text-sm ${isDark ? "text-gray-500" : "text-gray-500"
                  }`}
              >
                Designed & Developed with{" "}
                <span className="text-[#D90B1C] animate-pulse">❤️</span> by{" "}
                <span className="font-bold text-[#D90B1C]">
                  {CONTACT_INFO.companyName}
                </span>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Enhanced Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-20 right-4 sm:bottom-1 sm:right-6 p-2 sm:p-3 transition-all transform hover:scale-110 z-50 group ${isDark ? "text-white" : "text-black"
            }`}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </>
  );
}
