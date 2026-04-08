"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  GraduationCap,
  ClipboardList,
  Smile,
  Users,
  BookMarked,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    color: "emerald",
    title: "Concept-Based Teaching",
    description:
      "We prioritise understanding over memorisation. Students learn the 'why' behind every topic so knowledge sticks long after exams.",
  },
  {
    icon: GraduationCap,
    color: "blue",
    title: "Experienced Faculty",
    description:
      "Our teachers are highly qualified subject specialists with years of proven classroom experience and board exam expertise.",
  },
  {
    icon: ClipboardList,
    color: "amber",
    title: "Regular Tests & Tracking",
    description:
      "Frequent tests, weekly assessments and performance reports keep students accountable and parents informed.",
  },
  {
    icon: Smile,
    color: "violet",
    title: "Motivating Environment",
    description:
      "A disciplined yet encouraging atmosphere where students feel safe to ask questions and grow both academically and personally.",
  },
  {
    icon: Users,
    color: "emerald",
    title: "Small Batch Sizes",
    description:
      "Limited seats per batch ensure personal attention and that no student falls behind.",
  },
  {
    icon: BookMarked,
    color: "blue",
    title: "Structured Study Plans",
    description:
      "Detailed syllabi coverage plans aligned with board schedules — so students are always on track, never scrambling.",
  },
];

const colorMap = {
  emerald: { bg: "bg-emerald-50", icon: "bg-emerald-100 text-emerald-600", border: "border-emerald-200" },
  blue: { bg: "bg-blue-50", icon: "bg-blue-100 text-blue-600", border: "border-blue-200" },
  amber: { bg: "bg-amber-50", icon: "bg-amber-100 text-amber-600", border: "border-amber-200" },
  violet: { bg: "bg-violet-50", icon: "bg-violet-100 text-violet-600", border: "border-violet-200" },
};

function FeatureCard({ icon: Icon, color, title, description, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const c = colorMap[color] ?? colorMap.emerald;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`flex flex-col gap-4 rounded-2xl border ${c.border} ${c.bg} p-6 hover:-translate-y-1 hover:shadow-md transition-all duration-300`}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${c.icon} shrink-0`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h3 className="font-bold text-slate-900 text-base mb-1">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="emerald" className="mb-4">Why Choose Farabi</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            What Sets Us Apart
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            We&apos;re not just a coaching centre — we&apos;re a learning community committed to
            your academic success.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <FeatureCard key={feat.title} {...feat} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
