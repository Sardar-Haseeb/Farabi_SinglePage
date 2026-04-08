"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Courses", href: "courses" },
  { label: "Why Us", href: "why-us" },
  { label: "Admissions", href: "admissions" },
  { label: "Contact", href: "contact" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  function handleNavClick(href) {
    setMobileOpen(false);
    setTimeout(() => scrollToSection(href), 80);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Go to top"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-600 shadow-md group-hover:bg-emerald-700 transition-colors">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span
              className={`font-bold text-base leading-tight transition-colors ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              <span className="text-emerald-500">Farabi</span> Coaching Centre
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  scrolled
                    ? "text-slate-600 hover:text-emerald-600 hover:bg-emerald-50"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Button
              onClick={() => handleNavClick("contact")}
              size="sm"
              className="shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              Enroll Now
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
              scrolled
                ? "text-slate-700 hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-t border-slate-200 shadow-lg">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 pb-1">
              <Button
                onClick={() => handleNavClick("contact")}
                className="w-full"
                size="default"
              >
                Enroll Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
