"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const REVIEWS = [
  {
    quote:
      "Superior Fence & Rail did an amazing job!!! I have a very tricky driveway… with a 13′ gate… I'm so impressed! And you should feel how easy the gates open!!!",
    name: "Tami Clark",
  },
  {
    quote:
      "I was hesitant to go with your company because you were the highest price, but I'm so glad I did. It looks incredible and Tyler did an awesome job. He built it exactly as planned.",
    name: "Diana Fortuna",
  },
  {
    quote:
      "They arrived on time, removed my old fence, and installed 90% of the new fence in one day. About 10 days later the owner called to see if I was happy. I thought companies stopped caring after they got the check.",
    name: "Glen Beck",
  },
  {
    quote:
      "High quality workmanship! Diligent with quote and then working with our moving timeline. Great crew who were respectful of our home and overall worksite. Exceeded our expectations.",
    name: "Beth Segars Ewing",
  },
  {
    quote:
      "This company went above and beyond everything that they told us they would do. Jason and his crew were here ahead of time and did not leave until the job was finished.",
    name: "Joe Halverson",
  },
  {
    quote:
      "The crew was on time each day of a two day job and were very courteous and professional. The board on board fence was built from scratch and installed perfectly straight and level.",
    name: "Peter O'Landa",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const visible = 3;

  const next = () => setIndex((i) => (i + 1) % REVIEWS.length);
  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);

  const shown = Array.from({ length: visible }).map(
    (_, i) => REVIEWS[(index + i) % REVIEWS.length]
  );

  return (
    <section id="testimonials" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brick-light">
              Testimonials
            </span>
            <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white text-balance">
              Trusted By Homeowners
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex text-brick-light">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-stone-light">
                4.8 average · 32,050 certified reviews
              </span>
            </div>
            <div className="hidden sm:flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonials"
                className="size-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonials"
                className="size-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {shown.map((r, i) => (
            <figure
              key={`${r.name}-${i}`}
              className="rounded-sm bg-charcoal-light border border-white/10 p-7 flex flex-col"
            >
              <Quote className="size-7 text-brick-light" strokeWidth={1.5} />
              <blockquote className="mt-4 text-stone-light font-light leading-relaxed flex-1">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-2 pt-4 border-t border-white/10">
                <div className="flex text-brick-light">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-white">
                  {r.name}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex sm:hidden gap-3 justify-center">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonials"
            className="size-10 flex items-center justify-center rounded-full border border-white/20 text-white"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonials"
            className="size-10 flex items-center justify-center rounded-full border border-white/20 text-white"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
