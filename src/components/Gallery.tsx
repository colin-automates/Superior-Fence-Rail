import Image from "next/image";

const PHOTOS = [
  {
    src: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/10/22104430/Superior-Jobs-14-23-Hi-res-22-scaled.webp",
    alt: "Vinyl privacy fence installed along a residential yard",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1718909704612-29e9707612b7?auto=format&fit=crop&w=1200&q=80",
    alt: "White picket fence lined with blooming flowers",
    span: "",
  },
  {
    src: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/10/22104620/Superior-Jobs-1-7-Hi-res-27-scaled.webp",
    alt: "Picket fence framing a home's front entry",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1769831190663-95fe8454d8c9?auto=format&fit=crop&w=1200&q=80",
    alt: "Wooden gate and privacy fence in warm sunlight",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1593617056478-fcf0db0a5f20?auto=format&fit=crop&w=1200&q=80",
    alt: "Chain link fencing along an open rural property line",
    span: "",
  },
  {
    src: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2025/10/22104749/GN109764-1-scaled.webp",
    alt: "Family backyard secured with pet-friendly privacy fencing",
    span: "sm:col-span-2",
  },
  {
    src: "https://d1qpm27e29dlmy.cloudfront.net/wp-content/uploads/2024/12/21131312/trex-seclusions-016-640x427-1.webp",
    alt: "Backyard pool enclosed with a code-compliant fence",
    span: "sm:col-span-2",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-stone-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brick">
            Real Projects
          </span>
          <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-charcoal text-balance">
            Our Work Speaks For Itself
          </h2>
          <p className="mt-4 max-w-xl text-charcoal/70 font-light text-lg">
            Get inspired by real installations from satisfied homeowners
            across our 120+ locations.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-4">
          {PHOTOS.map((p, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-sm group ${p.span}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 640px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
