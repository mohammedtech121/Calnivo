"use client";

import Image from "next/image";
import Link from "next/link";
import { useCalcNav } from "@/store/calculator-nav";

export function Logo() {
  const setHome = useCalcNav((s) => s.setHome);

  return (
    <Link
      href="/"
      onClick={setHome}
      className="group flex shrink-0 items-center gap-2.5 select-none rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
      aria-label="Calnivo home"
    >
      <Image
        src="/calnivo-logo.png"
        alt=""
        width={36}
        height={36}
        className="h-9 w-auto rounded-lg transition-transform group-hover:scale-105"
        priority
      />
      <span className="text-[22px] font-bold tracking-tight text-brand-ink">
        Calnivo
      </span>
    </Link>
  );
}

export function LogoInFooter() {
  return <Logo />;
}
