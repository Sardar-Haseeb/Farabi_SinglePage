"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Raza",
    role: "Matric Student (Class X – Science)",
    quote:
      "Farabi helped me understand Physics and Chemistry from scratch. My board result was way better than I expected. The teachers actually care about every student.",
    avatar: "AR",
    rating: 5,
    color: "emerald",
  },
  {
    name: "Fizza Malik",
    role: "Intermediate Student (Class XII – I.Com)",
    quote:
      "The Accounting teacher here explains concepts so clearly that even tricky journal entries make sense. I used to fear exams — now I look forward to tests!",
    avatar: "FM",
    rating: 5,
    color: "blue",
  },
  {
    name: "Usman Khan",
    role: "English Language Course Graduate",
    quote:
      "My spoken English improved dramatically within just a few months. The environment is encouraging and the structure goes from basics to confidence-building.",
    avatar: "UK",
    rating: 5,
    color: "amber",
  },
  {
    name: "Sana Qureshi",
    role: "Parent of Class IX Student",
    quote:
      "As a parent, I appreciate the regular tests and feedback. My son's grades and attitude toward studying completely changed after joining Farabi.",
    avatar: "SQ",
    rating: 5,
    color: "violet",
  },
];

const avatarColors = {
  emerald: "bg-emerald-600",
  blue: "bg-blue-600",
  amber: "bg-amber-500",
  violet: "bg-violet-600",
};

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.172c.969 0 1.372 1.24.588 1.81l-3.376 2.454a1 1 0 00-.364 1.118l1.286 3.967c.3.921-.755 1.688-1.54 1.118L10 14.347l-3.376 2.454c-.784.57-1.838-.197-1.539-1.118l1.286-3.967a1 1 0 00-.364-1.118L2.63 9.394c-.784-.57-.38-1.81.588-1.81h4.172a1 1 0 00.95-.69L9.049 2.927z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ name, role, quote, avatar, rating, color, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="relative flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
    >
      <Quote className="h-8 w-8 text-slate-200 absolute top-4 right-4" />
      <StarRating count={rating} />
      <p className="text-slate-600 text-sm leading-relaxed italic">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3 mt-auto pt-2 border-t border-slate-100">
        <div className={`w-10 h-10 rounded-full ${avatarColors[color] ?? "bg-slate-600"} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
          {avatar}
        </div>
        <div>
          <p className="font-semibold text-slate-800 text-sm">{name}</p>
          <p className="text-xs text-slate-500">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <Badge variant="blue" className="mb-4">Student Stories</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Real results speak for themselves. Here&apos;s what students and parents have
            experienced at Farabi Coaching Centre.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} {...t} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
