"use client";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/app/assets/images/images";

interface LogoProps {
  onClick?: () => void;
}

export function Logo({ onClick }: LogoProps) {

  return (
    <Link
      href="/"
      className="flex items-center space-x-3 group shrink-0"
      aria-label="Home - Growthik Media Digital Marketing Agency Pune"
      onClick={onClick}
    >
      <div className="relative px-2 py-1">
        <div className="relative h-8 w-[150px] sm:h-9 sm:w-[170px] lg:h-10 lg:w-[220px]">
          <Image
            src={images.BlackLogo}
            alt="Growthik Media logo, digital marketing agency in Pune"
            fill
            sizes="(min-width: 1024px) 220px, (min-width: 640px) 170px, 150px"
            className="object-contain dark:hidden"
            priority
          />
          <Image
            src={images.WhiteLogo}
            alt=""
            fill
            sizes="(min-width: 1024px) 220px, (min-width: 640px) 170px, 150px"
            className="hidden object-contain dark:block"
          />
        </div>
      </div>
    </Link>
  );
}
