import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DocumentInspector } from "../features/demo-inspector/components/document-inspector";

export function HomeHero() {
  return (
    <section className="pt-12 sm:pt-18 pb-12 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-5">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 dark:text-stone-50 leading-[1.1]">
          Ask your documents anything. Verify every answer.
        </h1>

        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl mx-auto">
          Upload PDFs, contracts, or reports and get clear answers linked directly to the exact page they came from.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/register">
            <Button size="lg" className="w-full sm:w-auto shadow-sm">
              Get started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <a href="#demo">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Try interactive example
            </Button>
          </a>
        </div>
      </div>

      <div id="demo" className="mt-12 sm:mt-16 scroll-mt-20">
        <DocumentInspector />
      </div>
    </section>
  );
}
