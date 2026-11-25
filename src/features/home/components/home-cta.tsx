import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeCta() {
  return (
    <>
      <section className="py-16 sm:py-24 border-t border-stone-200/80 dark:border-stone-800 bg-[#F4EFE6] text-stone-900 dark:bg-[#141210] dark:text-stone-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Ready to try it on your own files?
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Create an account, upload your first document, and get answers backed by page references.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto shadow-sm">
                Get started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200/80 dark:border-stone-800/80 py-8 text-xs text-stone-500 dark:text-stone-400 bg-[#FAF8F5] dark:bg-[#0C0A09]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>DocIntel AI — Document Q&amp;A with source references</span>
          <span>© 2026 DocIntel AI. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
