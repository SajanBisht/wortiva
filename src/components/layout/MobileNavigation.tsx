"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CheckSquare,
  Home,
  Languages,
  LineChart,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOBILE_TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/quizzes", label: "Quizzes", icon: CheckSquare },
  { href: "/vocabulary", label: "Vocab", icon: Languages },
  { href: "/progress", label: "Progress", icon: LineChart },
];

export function MobileNavigation() {
  const pathname = usePathname();

  // Hide mobile bottom bar inside focused quiz runner to prevent accidental taps
  if (pathname.startsWith("/quizzes/") && pathname !== "/quizzes") {
    return null;
  }

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-5">
        {MOBILE_TABS.map((tab) => {
          const isActive =
            tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold transition-colors",
                isActive ? "text-[#DC3545]" : "text-[#64748B]"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
