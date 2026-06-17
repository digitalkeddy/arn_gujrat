

import { Mail, Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";

interface HeaderProps {
  email: string;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  openQuote: () => void;
}

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Packages", href: "#packages" },
  { name: "Destinations", href: "#destinations" },
  { name: "About", href: "#why" },
  { name: "FAQ", href: "#faq" },
];

const handleNavClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  setMenuOpen?: (open: boolean) => void
) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerHeight = 80;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMenuOpen?.(false);
  }
};

export const Header = ({
  email,
  menuOpen,
  setMenuOpen,
  openQuote,
}: HeaderProps) => {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/30 bg-white/80 shadow-lg backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="ARN Holidays"
            className="h-10 w-auto max-w-[140px] object-contain sm:h-12 sm:max-w-[160px] md:h-14 md:max-w-[180px] lg:h-16"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-semibold text-gray-700 transition hover:text-[#7A01CA]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700"
          >
            <Mail size={16} /> {email}
          </a>
          <button
            onClick={openQuote}
            className="rounded-md bg-gradient-to-r from-[#7A01CA] to-[#9900ff] px-6 py-3 text-sm font-black text-white shadow-lg transition hover:scale-105"
          >
            Get Free Quote
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl bg-[#e9d7f6] p-2 text-[#640F9C] lg:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-orange-100 bg-white px-4 py-5 shadow-xl">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, setMenuOpen)}
                className="rounded-lg px-3 py-2 text-base font-semibold text-gray-700 transition hover:bg-[#e6c8fa] hover:text-[#640F9C]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-4 border-t border-gray-100 pt-5">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700"
            >
              <Mail size={16} /> {email}
            </a>
            <button
              onClick={() => {
                openQuote();
                setMenuOpen(false);
              }}
              className="w-full rounded-md bg-gradient-to-r from-[#640F9C] to-[#640F9C] px-6 py-3 text-sm font-black text-white shadow-lg transition hover:scale-[1.02]"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};