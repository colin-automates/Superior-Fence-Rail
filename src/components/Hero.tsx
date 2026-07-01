import Image from "next/image";
import { Phone, Star, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] flex items-end overflow-hidden bg-charcoal">
      <Image
        src="https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/01/22115432/image-4-1.webp"
        alt="Custom wood privacy fence installed by Superior Fence & Rail"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pb-16 pt-40 sm:pb-24">
        <div className="flex items-center gap-2 text-brick-light">
          <span className="h-px w-10 bg-brick-light" />
          <span className="text-xs font-semibold tracking-[0.25em] uppercase">
            20+ Years Building North America&apos;s Fences
          </span>
        </div>

        <h1 className="mt-6 max-w-3xl text-balance font-display font-semibold text-5xl sm:text-6xl md:text-7xl leading-[0.98] text-white">
          Superior Fence &amp; Rail
        </h1>
        <p className="mt-5 max-w-xl text-balance text-lg sm:text-xl text-stone-light font-light">
          Nobody installs more fences — or offers more choices — than we do.
          Wood, vinyl, aluminum, iron &amp; chain link, built right and backed
          for years to come.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <a
            href="tel:7048624941"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-brick px-7 py-4 text-base font-semibold tracking-wide text-white hover:bg-brick-light transition-colors"
          >
            <Phone className="size-5" strokeWidth={2.5} />
            Call (704) 862-4941
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 backdrop-blur-sm px-7 py-4 text-base font-semibold tracking-wide text-white hover:bg-white/15 transition-colors"
          >
            Get a Free Quote
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/15 pt-7">
          <div className="flex items-center gap-2">
            <div className="flex text-brick-light">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <span className="text-sm text-stone-light">
              <span className="font-semibold text-white">4.8 avg</span> · 32,050 certified reviews
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-stone-light">
            <ShieldCheck className="size-4 text-brick-light" />
            Industry-leading warranties
          </div>
          <div className="text-sm text-stone-light">
            <span className="font-semibold text-white">120+</span> locations nationwide
          </div>
        </div>
      </div>
    </section>
  );
}
