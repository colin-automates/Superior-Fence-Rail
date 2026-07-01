import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    title: "Wood & Vinyl",
    desc: "Timeless privacy and picket styles alongside modern, low-maintenance vinyl — built to hold its line for decades.",
    img: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/10/22104430/Superior-Jobs-14-23-Hi-res-22-scaled.webp",
  },
  {
    title: "Picket & Garden Fencing",
    desc: "Classic curb-appeal picket styles that frame the entry and keep gardens protected without closing off the view.",
    img: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/10/22104620/Superior-Jobs-1-7-Hi-res-27-scaled.webp",
  },
  {
    title: "Pet & Family Solutions",
    desc: "Secure, dog-proof privacy fencing built for backyards where kids and pets run free.",
    img: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/10/22104749/GN109764-1-scaled.webp",
  },
  {
    title: "Pool & Security Fencing",
    desc: "Code-compliant pool enclosures and security fencing engineered for safety without sacrificing style.",
    img: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2024/12/21131312/trex-seclusions-016-640x427-1.webp",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brick-light">
              Our Fence Catalog
            </span>
            <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white text-balance">
              Find The Perfect Fence
            </h2>
          </div>
          <p className="max-w-md text-stone-light font-light">
            Modern low-maintenance options and timeless classics — 1,000+
            fencing options, each designed to enhance your home and meet your
            needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-sm min-h-[22rem] flex flex-col justify-end"
            >
              <Image
                src={s.img}
                alt={s.title}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />
              <div className="relative z-10 p-7 sm:p-8">
                <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white flex items-center gap-2">
                  {s.title}
                  <ArrowUpRight className="size-5 text-brick-light opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                </h3>
                <p className="mt-2 text-stone-light font-light max-w-sm">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
