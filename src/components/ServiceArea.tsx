"use client";

import { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";

export function ServiceArea() {
  const [zip, setZip] = useState("");

  return (
    <section id="area" className="relative bg-brick py-24 sm:py-28 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, white 0, white 2px, transparent 2px, transparent 48px)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-white/70">
          120+ Locations Nationwide
        </span>
        <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white text-balance">
          One Near You
        </h2>
        <p className="mt-4 text-lg text-white/85 font-light max-w-xl mx-auto">
          Nobody installs more fences across North America — enter your ZIP
          and we&apos;ll connect you with your nearest Superior Fence &amp;
          Rail expert.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-9 mx-auto max-w-md flex flex-col sm:flex-row gap-3"
        >
          <div className="flex-1 flex items-center gap-2 rounded-sm bg-white/95 px-4 py-3.5">
            <MapPin className="size-5 text-brick shrink-0" />
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter your ZIP code"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="w-full bg-transparent text-charcoal placeholder:text-charcoal/50 outline-none text-base"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-charcoal px-6 py-3.5 text-sm font-semibold tracking-wide text-white hover:bg-charcoal-light transition-colors"
          >
            Find My Location
            <ArrowRight className="size-4" />
          </button>
        </form>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-white/80">
          <span>Wood</span>
          <span className="text-white/40">·</span>
          <span>Vinyl</span>
          <span className="text-white/40">·</span>
          <span>Aluminum</span>
          <span className="text-white/40">·</span>
          <span>Iron</span>
          <span className="text-white/40">·</span>
          <span>Chain Link</span>
          <span className="text-white/40">·</span>
          <span>Ranch Rail</span>
        </div>
      </div>
    </section>
  );
}
