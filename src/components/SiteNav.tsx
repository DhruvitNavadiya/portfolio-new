"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work", section: "projects" },
  { href: "/blog", label: "Blog", section: "blog" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

const sectionOf = (l: (typeof LINKS)[number]) => l.section ?? l.href.slice(2);

const easeOut = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/* ================================================================== */
/*  SITE NAV — on the home page it slides in once the hero is past   */
/* ================================================================== */
export function SiteNav() {
  const lenis = useLenis();
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const visible = !home || scrolled;
  const isActive = (l: (typeof LINKS)[number]) => (home ? section === sectionOf(l) : pathname.startsWith(l.href));

  /* Show the bar after most of the hero has scrolled away; the hero has its own marquee up top */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Highlight the section that crosses the middle of the viewport */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(sectionOf(l))).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  /* On the home page, links to one of its sections glide there instead of jumping */
  const go = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!home || !href.startsWith("/#") || !lenis) return;
    e.preventDefault();
    lenis.scrollTo(href.slice(1), { duration: 1.6, easing: easeOut });
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            className="fixed top-4 inset-x-0 z-[90] flex justify-center px-4 pointer-events-none"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav
              aria-label="Primary"
              className="pointer-events-auto flex items-center gap-1 w-full max-w-4xl pl-4 pr-1.5 py-1.5 border border-white/[0.1] bg-black/70 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
            >
              <Link
                href="/"
                onClick={(e) => {
                  if (!home || !lenis) return;
                  e.preventDefault();
                  lenis.scrollTo(0, { duration: 1.6, easing: easeOut });
                }}
                className="mr-auto inline-flex items-center min-h-11 text-base font-semibold tracking-tight text-white"
              >
                Dhruvit Navadiya
              </Link>

              {/* Desktop links */}
              <ul className="hidden md:flex items-center">
                {LINKS.slice(0, -1).map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={(e) => go(e, l.href)}
                      aria-current={isActive(l) ? (home ? "true" : "page") : undefined}
                      className={`relative inline-flex items-center min-h-11 px-3 text-[0.9375rem] transition-colors ${isActive(l) ? "text-white" : "text-white/70 hover:text-white"}`}
                    >
                      {l.label}
                      {isActive(l) && <motion.span layoutId="nav-active" className="absolute left-3 right-3 bottom-1.5 h-px bg-white" />}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href="/#contact"
                onClick={(e) => go(e, "/#contact")}
                className="hidden sm:inline-flex items-center min-h-11 ml-2 px-4 bg-white text-black text-[0.9375rem] font-medium hover:bg-white/85 transition-colors"
              >
                Hire me
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setOpen((o) => !o)}
                className="md:hidden ml-1 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile menu sheet */}
      <AnimatePresence>
        {open && visible && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-x-4 top-[4.5rem] z-[89] md:hidden border border-white/[0.1] bg-[#050505]/[0.97] backdrop-blur-md"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="py-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    aria-current={isActive(l) ? (home ? "true" : "page") : undefined}
                    className={`flex items-center min-h-12 px-5 text-lg ${isActive(l) ? "text-white" : "text-white/70"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
