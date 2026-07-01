import Image from "next/image";
import { Phone, Clock, ShieldCheck, Award } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative bg-charcoal py-24 sm:py-32 overflow-hidden">
      <Image
        src="https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/01/22115432/image-4-1.webp"
        alt=""
        fill
        className="object-cover object-center opacity-20"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/95 to-charcoal/80" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brick-light">
          Getting Started Is Easy
        </span>
        <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white text-balance">
          Let&apos;s Plan Your Fence
        </h2>
        <p className="mt-4 text-lg text-stone-light font-light max-w-xl mx-auto">
          We&apos;ll help you find the perfect fence and the best value —
          backed by industry-leading warranties and 20+ years of experience.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:7048624941"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-brick px-8 py-4 text-base font-semibold tracking-wide text-white hover:bg-brick-light transition-colors"
          >
            <Phone className="size-5" strokeWidth={2.5} />
            Call (704) 862-4941
          </a>
          <a
            href="#area"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 px-8 py-4 text-base font-semibold tracking-wide text-white hover:bg-white/10 transition-colors"
          >
            Get a Free Quote
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="rounded-sm border border-white/10 bg-white/5 p-6">
            <Clock className="size-6 text-brick-light" />
            <h3 className="mt-3 font-display font-semibold text-lg text-white">
              Free Estimates
            </h3>
            <p className="mt-1 text-sm text-stone-light font-light">
              Call or request a quote online — a local expert will follow up
              to schedule your on-site estimate.
            </p>
          </div>
          <div className="rounded-sm border border-white/10 bg-white/5 p-6">
            <ShieldCheck className="size-6 text-brick-light" />
            <h3 className="mt-3 font-display font-semibold text-lg text-white">
              Warranty
            </h3>
            <p className="mt-1 text-sm text-stone-light font-light">
              Best-in-class, industry-leading warranties on every install.
            </p>
          </div>
          <div className="rounded-sm border border-white/10 bg-white/5 p-6">
            <Award className="size-6 text-brick-light" />
            <h3 className="mt-3 font-display font-semibold text-lg text-white">
              Reputation
            </h3>
            <p className="mt-1 text-sm text-stone-light font-light">
              4.8 stars across 32,050+ certified customer reviews.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
