"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, CalendarDays, Clock, ChevronRight } from "lucide-react";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const sessions = [
  {
    title: "Session 2025–26",
    status: "Open Now",
    statusColor: "bg-emerald-500",
    details: [
      "Classes for all levels (IX through XII, I.Com, B.Com, English)",
      "Classes started from 6th April 2026",
      "Seats filling fast – enrol immediately",
    ],
    urgent: true,
  },
  {
    title: "Class IX – Session 2026–27",
    status: "Advance Admission",
    statusColor: "bg-blue-500",
    details: [
      "Secure your seat for the upcoming academic year",
      "Early enrolment discount may apply",
      "Limited seats per batch",
    ],
    urgent: false,
  },
];

function SessionCard({ title, status, statusColor, details, urgent, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`relative rounded-2xl border-2 bg-white p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-300 ${
        urgent ? "border-emerald-400 shadow-md shadow-emerald-50" : "border-blue-300"
      }`}
    >
      {urgent && (
        <div className="absolute -top-3 left-6">
          <span className="inline-flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            <AlertCircle className="h-3 w-3" /> Limited Seats
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-extrabold text-slate-900">{title}</h3>
        <span className={`shrink-0 inline-flex items-center text-white text-xs font-semibold px-3 py-1 rounded-full ${statusColor}`}>
          {status}
        </span>
      </div>

      <ul className="flex flex-col gap-2">
        {details.map((d) => (
          <li key={d} className="flex items-start gap-2 text-slate-600 text-sm">
            <ChevronRight className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
            {d}
          </li>
        ))}
      </ul>

      <Button
        onClick={() => scrollToSection("contact")}
        variant={urgent ? "default" : "outline"}
        size="sm"
        className="mt-auto w-fit"
      >
        Apply Now
      </Button>
    </motion.div>
  );
}

export default function Admissions() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="admissions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <Badge variant="amber" className="mb-4">Admissions 2026</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Admissions Are Open Now
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Don&apos;t miss out — seats are limited per batch to ensure quality attention. 
            Enrol today and start your journey toward academic excellence.
          </p>
        </motion.div>

        {/* Info strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <div className="flex items-center gap-2 text-slate-600 bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
            <CalendarDays className="h-5 w-5 text-emerald-500" />
            <span className="text-sm font-medium">Classes started: <strong>6th April 2026</strong></span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
            <Clock className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-medium">Early enrolment encouraged</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 bg-red-50 rounded-xl px-4 py-3 border border-red-200">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span className="text-sm font-medium text-red-700">Seats are limited — act fast!</span>
          </div>
        </motion.div>

        {/* Session cards */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {sessions.map((session, i) => (
            <SessionCard key={session.title} {...session} delay={i * 0.15} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-14 text-center"
        >
          <p className="text-slate-500 mb-4 text-sm">
            Have questions about admissions? We&apos;re happy to help.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => scrollToSection("contact")} size="lg">
              Contact Us to Enroll
            </Button>
            <a
              href="https://wa.me/923119178729"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg">
                WhatsApp Us
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
