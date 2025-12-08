import React from "react";

interface HeroSectionProps {
  headline: string;
  tagline: string;
  subtext: string;
  ctaText: string;
  ctaHref: string;
}

export function HeroSection({
  headline,
  tagline,
  subtext,
  ctaText,
  ctaHref,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0">
        <div className="h-full w-full bg-cover bg-center opacity-40" style={{ backgroundImage: "url('/images/hero-livingroom.jpg')" }} />
      </div>
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center md:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-200">
          {tagline}
        </p>
        <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
          {headline}
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-sky-50/90 md:text-base">
          {subtext}
        </p>
        <a
          href={ctaHref}
          className="mt-8 inline-flex items-center rounded-full bg-brandBlue px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:bg-sky-500"
        >
          {ctaText}
        </a>
      </div>
      <div className="h-8 w-full bg-white md:h-12" />
    </section>
  );
}
