"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Next-Gen", href: "#nextgen" },
  { label: "Startups", href: "#startups" },
  { label: "Awards", href: "#achievements" },
  { label: "Social", href: "#social" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-3xl border bg-white/95 px-6 py-4 sm:px-8 sm:py-5 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "border-rose-200/90 shadow-[0_14px_40px_-10px_rgba(244,63,94,0.16)]"
              : "border-rose-100 shadow-[0_10px_32px_-10px_rgba(244,63,94,0.1)]"
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={() => setActive("#home")}
            className="flex items-center gap-3.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[#3B1122] shrink-0"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] text-white shadow-lg shadow-rose-500/25">
              <Terminal className="h-6 w-6" />
            </span>
            <span>
              Sumit
              <span className="bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] bg-clip-text text-transparent">
                .dev
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActive(item.href)}
                  className={`relative rounded-xl px-3.5 py-2.5 text-[15px] font-bold transition-colors ${
                    isActive ? "text-white" : "text-[#4A1525] hover:text-[#FF2E63]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] shadow-md shadow-rose-500/25"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="xl:hidden rounded-2xl border border-rose-100 bg-[#FFF0F3] p-3 text-[#4A1525] hover:border-rose-300 hover:text-[#FF2E63] transition"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Animated Mobile / Tablet Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden mx-auto mt-3 max-w-7xl rounded-3xl border border-rose-100 bg-white/95 p-5 backdrop-blur-xl shadow-xl shadow-rose-500/10"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActive(item.href);
                        setOpen(false);
                      }}
                      className={`rounded-xl px-4 py-3 text-center text-base font-bold transition ${
                        isActive
                          ? "bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] text-white shadow-md shadow-rose-500/20"
                          : "border border-rose-100 bg-[#FFF8F9] text-[#4A1525] hover:border-rose-300 hover:text-[#FF2E63]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer so the large fixed header doesn't overlap the Hero section */}
      <div className="h-32" />
    </>
  );
}