import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030914] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF781F]/40 bg-[#0B192A]">
                <span className="text-sm font-bold text-[#FF781F]">T</span>
              </div>
              <span className="text-lg font-bold text-[#F5F7FA]">
                TAVAS<span className="font-normal text-[#A5B1C2]">Labs</span>
              </span>
            </Link>
            <p className="text-xs text-[#A5B1C2] leading-relaxed">
              Building intelligent solutions for a smarter, more sustainable world.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#071426] text-[#A5B1C2] hover:border-[#FF781F]/50 hover:text-[#FF781F] transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#071426] text-[#A5B1C2] hover:border-[#FF781F]/50 hover:text-[#FF781F] transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-[#A5B1C2]">
              <li><Link href="/" className="hover:text-[#FF781F] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#FF781F] transition-colors">About</Link></li>
              <li><Link href="/capabilities" className="hover:text-[#FF781F] transition-colors">Capabilities</Link></li>
              <li><Link href="/industries" className="hover:text-[#FF781F] transition-colors">Industries</Link></li>
              <li><Link href="/contact" className="hover:text-[#FF781F] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-xs text-[#A5B1C2]">
              <li><Link href="/capabilities#design" className="hover:text-[#FF781F] transition-colors">AI Powered Design</Link></li>
              <li><Link href="/capabilities#simulation" className="hover:text-[#FF781F] transition-colors">Simulation</Link></li>
              <li><Link href="/capabilities#optimisation" className="hover:text-[#FF781F] transition-colors">Optimisation</Link></li>
              <li><Link href="/capabilities#sustainability" className="hover:text-[#FF781F] transition-colors">Sustainability</Link></li>
              <li><Link href="/tavas-nexus" className="hover:text-[#FF781F] transition-colors">TAVAS NEXUS</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              Contact
            </h3>
            <a
              href="mailto:hello@tavaslabs.com"
              className="inline-flex items-center gap-2 text-xs text-[#A5B1C2] hover:text-[#FF781F] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#FF781F]" />
              hello@tavaslabs.com
            </a>
            <p className="text-sm font-bold tracking-wide text-[#F5F7FA] pt-2">
              INTELLIGENCE BY <span className="text-[#FF781F]">DESIGN</span>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-[11px] text-[#A5B1C2] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} TAVAS Labs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-[#F5F7FA]">Privacy Policy</Link>
            <Link href="/about" className="hover:text-[#F5F7FA]">Terms of Service</Link>
            <Link href="/capabilities" className="hover:text-[#F5F7FA]">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
