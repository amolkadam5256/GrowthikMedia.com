"use client";

import React from "react";
import { Calendar, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import PageArt from "@/components/PublicComponents/ui/PageArt";

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-(--border-light) bg-(--background)">
      {/* Premium Gradient Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -right-[10%] w-[40vw] h-[40vw] bg-red-600/5 dark:bg-red-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -left-[10%] w-[30vw] h-[30vw] bg-red-600/5 dark:bg-red-600/5 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] left-[5%] w-32 h-32 border border-red-600/10 rounded-full animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-600/10 dark:bg-red-600/20 text-red-600 dark:text-red-500 font-bold text-xs uppercase tracking-widest mb-8 border-l-4 border-red-600 rounded-r-full">
              Digital Marketing Agency in Pune
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black mb-8 leading-[1.05] tracking-tight text-(--text-primary) uppercase transition-colors">
              Let’s Grow <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">
                Your Business
              </span>
              <br />
              Digitally.
            </h1>

            <p className="text-lg sm:text-xl text-(--text-secondary) font-medium mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed border-l-2 border-red-600/30 dark:border-red-600/50 pl-6">
              Looking for a reliable digital marketing agency in Pune? Growthik
              Media helps businesses grow through SEO, social media marketing,
              PPC advertising and high-performance websites.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 mb-12">
              <a
                href="#consultation"
                aria-label="Book a digital marketing strategy call"
                className="group relative px-8 py-5 bg-red-600 text-white font-black uppercase tracking-wider overflow-hidden w-full sm:w-auto text-center rounded-xl transition-all shadow-xl shadow-red-600/20 hover:shadow-red-600/40 hover:-translate-y-1 active:scale-95"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Book Strategy Call
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </a>

              <a
                href={`tel:${CONTACT_INFO.phone.primary || "+918055754054"}`}
                aria-label="Call Growthik Media now"
                className="group relative px-8 py-5 bg-transparent border-2 border-(--border) text-(--text-primary) font-black uppercase tracking-wider w-full sm:w-auto text-center rounded-xl hover:bg-(--text-primary) hover:text-(--background) transition-all active:scale-95"
              >
                <span className="flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5" />
                  Call Us Now
                </span>
              </a>
            </div>

            {/* Contact Highlights - Modern Cards */}
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="p-4 rounded-xl border border-(--border) bg-(--surface) shadow-sm group hover:border-red-600/50 transition-all">
                <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest mb-1">
                  Phone
                </p>
                <a
                  href="tel:+918055754054"
                  className="text-sm font-bold text-(--text-primary) break-all block"
                >
                  +91 80557 54054
                </a>
              </div>
              <div className="p-4 rounded-xl border border-(--border) bg-(--surface) shadow-sm group hover:border-red-600/50 transition-all">
                <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest mb-1">
                  Email
                </p>
                <a
                  href="mailto:growthikmedia@gmail.com"
                  className="text-sm font-bold text-(--text-primary) break-all block"
                >
                  growthikmedia@gmail.com
                </a>
              </div>
            </div>
          </div>

          <PageArt name="contact" priority />
        </div>
      </div>
    </section>
  );
}
