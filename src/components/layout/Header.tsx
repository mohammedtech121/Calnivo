"use client";

import { useState } from "react";
import { Search, X, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCalcNav } from "@/store/calculator-nav";
import {
  CALCULATORS,
  searchCalculators,
  type CalculatorMeta,
  CATEGORY_META,
} from "@/lib/calculators/registry";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const CATEGORY_LINKS = [
  { id: "financial", href: "/calculators#category-financial", label: "Finance" },
  { id: "health", href: "/calculators#category-health", label: "Health" },
  { id: "math", href: "/calculators#category-math", label: "Math" },
  { id: "other", href: "/calculators#category-other", label: "Everyday" },
] as const;

export function Header() {
  const [focused, setFocused] = useState(false);
  const { query, setQuery } = useCalcNav();

  const results: CalculatorMeta[] = focused && query ? searchCalculators(query).slice(0, 8) : [];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand bg-brand-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Logo />

        {/* Desktop category nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Calculator categories">
          {CATEGORY_LINKS.map((c) => {
            const cat = CATEGORY_META[c.id as keyof typeof CATEGORY_META];
            const CatIcon = cat.icon;
            return (
              <Link
                key={c.id}
                href={c.href}
                className={cn(
                  "group flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-brand-muted transition-colors hover:bg-white hover:text-brand-ink",
                )}
              >
                <CatIcon className={cn("h-4 w-4", cat.fg)} />
                {c.label}
              </Link>
            );
          })}
        </nav>

        {/* Search */}
        <div
          className="relative ml-auto min-w-0 flex-1 max-w-md"
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
        >
          <div
            className={cn(
              "flex items-center gap-2 rounded-xl border bg-white px-3 py-2 transition-all",
              focused
                ? "border-brand-accent ring-2 ring-brand-accent/20"
                : "border-brand hover:border-brand-muted/40",
            )}
          >
            <Search className="h-4 w-4 shrink-0 text-brand-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder={`Search ${CALCULATORS.length} calculators…`}
              className="min-w-0 flex-1 text-ellipsis bg-transparent text-sm text-brand-ink placeholder:text-brand-muted/70 outline-none"
            />
            {query && (
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setQuery("")}
                className="shrink-0 text-brand-muted hover:text-brand-ink"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Results dropdown */}
          {results.length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border border-brand bg-white shadow-brand-lg max-[481px]:left-auto max-[481px]:w-[calc(100vw-2rem)]">
              <ul className="max-h-80 overflow-y-auto scroll-thin py-1.5">
                {results.map((r) => {
                  const Icon = r.icon;
                  return (
                    <li key={r.id}>
                      <Link
                        href={`/calculators/${r.id}`}
                        onClick={() => {
                          setQuery("");
                          setFocused(false);
                        }}
                        className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/70 text-brand-accent-deep">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-brand-ink">
                            {r.name}
                          </span>
                          <span className="block truncate text-xs text-brand-muted">
                            {r.short}
                          </span>
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-brand-muted/60" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {focused && query && results.length === 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-xl border border-brand bg-white px-4 py-3 text-sm text-brand-muted shadow-brand-lg max-[481px]:left-auto max-[481px]:w-[calc(100vw-2rem)]">
              No calculators match &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
