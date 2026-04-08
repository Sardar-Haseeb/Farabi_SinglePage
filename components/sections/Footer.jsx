"use client";

import { GraduationCap, Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "home" },
  { label: "About Us", href: "about" },
  { label: "Courses", href: "courses" },
  { label: "Why Farabi", href: "why-us" },
  { label: "Admissions", href: "admissions" },
  { label: "Contact", href: "contact" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function FooterLink({ href, children }) {
  if (href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
      >
        {children}
      </a>
    );
  }
  return (
    <button
      onClick={() => scrollToSection(href)}
      className="text-left text-slate-400 hover:text-emerald-400 transition-colors text-sm cursor-pointer"
    >
      {children}
    </button>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-white text-base leading-tight">
                <span className="text-emerald-400">Farabi</span> Coaching Centre
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Empowering young minds with concept-based learning in Karachi. Classes IX–XII,
              I.Com, B.Com &amp; English Language.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-1">
              <a
                href="https://www.facebook.com/farabicoachingcentre/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/farabicoachingcentre/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/923119178729"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-[#25D366] flex items-center justify-center transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
              Our Programs
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "Class IX & X (Science)",
                "Class IX & X (Commerce)",
                "Class XI & XII (Intermediate)",
                "I.Com & B.Com",
                "English Language Course",
              ].map((c) => (
                <li key={c}>
                  <button
                    onClick={() => scrollToSection("courses")}
                    className="text-slate-400 hover:text-emerald-400 transition-colors text-sm cursor-pointer text-left"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
              Contact Info
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  MC-851, Pathar Road, Green Town, Shah Faisal Colony, Karachi
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-500 shrink-0" />
                <a
                  href="tel:+923119178729"
                  className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
                >
                  +92-333-3737490
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                <a
                  href="mailto:shr.script@gmail.com"
                  className="text-slate-400 hover:text-emerald-400 transition-colors text-sm break-all"
                >
                  shr.script@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © 2026 Farabi Coaching Centre. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Karachi, Sindh, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
