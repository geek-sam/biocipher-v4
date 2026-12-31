import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const links = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technology", href: "/technology" },
  { label: "Therapeutics", href: "/therapeutics" },
  { label: "Partnerships", href: "/partnerships" },
  // { label: "Case studies", href: "/case-studies" },
  // { label: "Insights", href: "/insights" },
  // { label: "About us", href: "/about" },
  // { label: "Contact", href: "/contact" },
];

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[90] pt-4 md:pt-6">
      <div className="shell flex items-center justify-between gap-2">
        {/* Logo */}
        <a
          href="/"
          className="pointer-events-auto flex h-14 shrink-0 items-center rounded-[22px_5px] bg-paper px-4 shadow-[0_10px_30px_-12px_rgb(33_26_66/0.25)]"
        >
          <img
            src="/images/logo.png"
            alt="BioCipher Logo"
            className="h-9 w-auto object-cover lg:h-10"
          />
        </a>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* Desktop Navigation */}
          <nav className="hidden h-14 items-center gap-1 rounded-[22px_5px] bg-white/90 px-2 text-ink shadow-[0_10px_30px_-12px_rgb(33_26_66/0.25)] backdrop-blur-xl md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="rounded-[14px_4px] px-2 py-2.5 text-sm whitespace-nowrap lg:px-4 lg:text-[15px] transition-colors hover:bg-mist aria-[current=page]:bg-[#e6e2f3]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="/contact"
            className="btn btn-night hidden h-14 !px-2 !pl-5 whitespace-nowrap shadow-[0_10px_30px_-12px_rgb(33_26_66/0.25)] sm:inline-flex"
          >
            Book a call
            <img
              src="/team/koraline.png"
              alt="Book a call"
              className="h-10 w-10 rounded-[14px_4px] object-cover"
            />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="flex h-14 w-14 items-center justify-center rounded-[22px_5px] bg-white/90 text-xl text-ink shadow-[0_10px_30px_-12px_rgb(33_26_66/0.25)] backdrop-blur-xl md:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        inert={!menuOpen}
        className={`shell mt-2 bg-white p-7 text-ink shadow-2xl transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] petal-flip md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100 [clip-path:inset(0_0_0_0)]"
            : "pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav className="flex flex-col">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="title border-b border-line py-4 text-2xl"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className="btn btn-night mt-7 w-full"
        >
          Book a call →
        </a>
      </div>
    </header>
  );
};

export default Navbar;
