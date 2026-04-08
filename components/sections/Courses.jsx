"use client";

import { BookOpen, FlaskConical, BarChart2, Globe, Calculator, Languages } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { Badge } from "@/components/ui/badge";

const courses = [
  {
    icon: FlaskConical,
    color: "emerald",
    title: "Class IX & X – Science",
    description:
      "Physics, Chemistry, Biology, Mathematics, and Computer Science taught with deep conceptual clarity. Strong board exam preparation.",
    tags: ["Matric", "Science", "Board Prep"],
  },
  {
    icon: BarChart2,
    color: "blue",
    title: "Class IX & X – Commerce",
    description:
      "Accounting, Business Studies, Economics, and more. Lay a strong foundation for I.Com and B.Com.",
    tags: ["Matric", "Commerce", "Accounting"],
  },
  {
    icon: BookOpen,
    color: "emerald",
    title: "Class XI & XII – Intermediate",
    description:
      "Pre-medical, Pre-engineering and ICS streams. Comprehensive coverage of FSc and ICom syllabi.",
    tags: ["Intermediate", "FSc", "ICS", "ICom"],
  },
  {
    icon: Calculator,
    color: "blue",
    title: "I.Com & B.Com",
    description:
      "Commerce education from intermediate through graduation level. Focus on Accounting, Economics, Statistics and Business Law.",
    tags: ["I.Com", "B.Com", "Commerce"],
  },
  {
    icon: Languages,
    color: "amber",
    title: "English Language Course",
    description:
      "Basic to Advanced. Communication skills, grammar, writing, and spoken fluency. Suitable for all age groups.",
    tags: ["Basic", "Advanced", "IELTS Prep", "Spoken"],
  },
  {
    icon: Globe,
    color: "violet",
    title: "All Streams – Academic Support",
    description:
      "Targeted support for students who need extra help catching up or getting ahead in any subject across their school curriculum.",
    tags: ["Support", "All Levels", "Remedial"],
  },
];

export default function Courses() {
  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="emerald" className="mb-4">Our Courses</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Programs We Offer
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            From Matric to Intermediate, I.Com, B.Com and English – we cover every
            major subject with expert, concept-first teaching.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <CourseCard key={course.title} {...course} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
