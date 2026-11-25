import React from "react";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function HomeNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF8F5]/85 dark:bg-[#0C0A09]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-8 w-8 rounded-xl bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 flex items-center justify-center shadow-xs">
            <FileText className="h-4 w-4" />
          </div>
          <span className="font-semibold text-base tracking-tight text-stone-900 dark:text-stone-100">
            DocIntel <span className="text-amber-600 dark:text-amber-500 font-normal">AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-600 dark:text-stone-400">
          <a href="#demo" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
            Live example
          </a>
          <a href="#benefits" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
            How it works
          </a>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <div className="h-4 w-px bg-stone-200 dark:bg-stone-800 hidden sm:block" />
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">
              Get started
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
