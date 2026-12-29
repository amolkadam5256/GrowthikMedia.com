"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed left-4 bottom-4 md:left-8 md:bottom-8 z-[100] group">
      {/* Pulse Animation Rings */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:animate-none"></div>
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse opacity-40 group-hover:animate-none"></div>

      <a
        href={CONTACT_INFO.social.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all duration-500 hover:scale-110 active:scale-90 overflow-visible"
        aria-label="Chat on WhatsApp"
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 25px #25D366`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0_10px_30px_rgba(37,211,102,0.4)`;
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 md:w-8 md:h-8 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.434 5.628 1.435h.004c6.551 0 11.888-5.335 11.891-11.893a11.826 11.826 0 00-3.48-8.413Z" />
        </svg>

        {/* Floating Label */}
        <span className="absolute left-full ml-4 px-4 py-2 bg-white text-[#25D366] text-sm font-bold rounded-xl opacity-0 transition-all duration-300 pointer-events-none -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap shadow-xl border border-gray-100">
          Chat with us!
        </span>
      </a>
    </div>
  );
}
