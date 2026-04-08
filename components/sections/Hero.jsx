"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Award, ClipboardCheck } from "lucide-react";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const trustBadges = [
  { icon: Users, label: "Limited Seats" },
  { icon: Award, label: "Experienced Faculty" },
  { icon: ClipboardCheck, label: "Regular Testing" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop&q=80"
        alt="Students studying in a bright modern classroom"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-900/70 to-emerald-900/60" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Pill badge */}
          <motion.div variants={itemVariants}>
            <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 backdrop-blur-sm text-sm px-4 py-1.5">
              🎓 Admissions Open – Session 2025–26 &amp; 2026–27
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight"
          >
            Empowering Young Minds with{" "}
            <span className="text-emerald-400">Concept-Based</span> Learning
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed"
          >
            Farabi Coaching Centre – Karachi &nbsp;|&nbsp; Classes IX to XII &nbsp;|&nbsp;
            I.Com &nbsp;|&nbsp; B.Com &nbsp;|&nbsp; English
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="shadow-xl hover:shadow-emerald-500/40 hover:scale-105 transition-all duration-200 text-base"
            >
              Join Session 2025–26
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("courses")}
              className="border-white/60 text-white bg-white/10 hover:bg-white/20 hover:border-white hover:text-white transition-all duration-200 text-base"
            >
              View Courses
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 mt-4"
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-white/90"
              >
                <Icon className="h-4 w-4 text-emerald-400" />
                {label}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="w-px h-8 bg-white/40 rounded-full" />
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
      </motion.div>
    </section>
  );
}
