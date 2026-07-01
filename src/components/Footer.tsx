import { Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-black py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo className="h-8 w-auto" light />

        <div className="flex items-center gap-6">
          <a
            href="tel:7048624941"
            className="flex items-center gap-2 text-sm text-stone-light hover:text-white transition-colors"
          >
            <Phone className="size-4 text-brick-light" />
            (704) 862-4941
          </a>
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="size-8 flex items-center justify-center rounded-full border border-white/15 text-stone-light hover:text-white hover:border-white/40 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="size-8 flex items-center justify-center rounded-full border border-white/15 text-stone-light hover:text-white hover:border-white/40 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <p className="text-xs text-stone-light/60">
          &copy; {new Date().getFullYear()}{" "}
          Superior Fence &amp; Rail. 120+ locations nationwide.
        </p>
      </div>
    </footer>
  );
}
