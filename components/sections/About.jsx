"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { CheckCircle2, BookOpen, Users, Link } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const highlights = [
  "Concept-based, exam-focused teaching methodology",
  "Qualified and experienced subject specialists",
  "Regular tests, assignments, and performance tracking",
  "Motivating and disciplined learning environment",
  "Linked to Farabi Schooling System – a proven educational network",
];

function FadeInSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <FadeInSection delay={0}>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop&q=80"
                  alt="Students engaged in learning at Farabi Coaching Centre"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent" />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">500+</p>
                  <p className="text-xs text-slate-500 font-medium">Students Taught</p>
                </div>
              </div>

              <div className="absolute -top-6 -left-4 sm:-left-6 bg-emerald-600 rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">10+</p>
                  <p className="text-xs text-emerald-100 font-medium">Years Experience</p>
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Text column */}
          <div className="flex flex-col gap-6">
            <FadeInSection delay={0.1}>
              <Badge variant="emerald" className="w-fit">About Farabi</Badge>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Building Futures Through{" "}
                <span className="text-emerald-600">Deeper Understanding</span>
              </h2>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                Farabi Coaching Centre is a trusted educational institute based in{" "}
                <strong className="text-slate-800">Green Town, Karachi</strong>. We
                specialise in helping students of Classes IX through XII — across both
                Science and Commerce streams — build a solid conceptual foundation that
                carries them through board exams and beyond.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.35}>
              <p className="text-slate-600 leading-relaxed">
                We go beyond rote memorisation. Our approach connects each topic to
                real-world application and exam strategy, ensuring students not only
                pass — they <em>excel</em>. Farabi Coaching Centre is proudly linked to
                the <strong className="text-slate-800">Farabi Schooling System</strong>,
                an established educational network in Karachi.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <ul className="flex flex-col gap-3 mt-2">
                {highlights.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-slate-700 text-sm sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
}
