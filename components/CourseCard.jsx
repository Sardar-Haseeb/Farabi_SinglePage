"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CourseCard({ icon: Icon, title, description, tags = [], color = "emerald", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const colorMap = {
    emerald: {
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      accent: "group-hover:border-emerald-500",
      shadow: "group-hover:shadow-emerald-100",
    },
    blue: {
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      accent: "group-hover:border-blue-500",
      shadow: "group-hover:shadow-blue-100",
    },
    amber: {
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      accent: "group-hover:border-amber-400",
      shadow: "group-hover:shadow-amber-100",
    },
    violet: {
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      accent: "group-hover:border-violet-400",
      shadow: "group-hover:shadow-violet-100",
    },
  };

  const c = colorMap[color] ?? colorMap.emerald;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="group h-full"
    >
      <Card
        className={`h-full border-2 border-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${c.accent} ${c.shadow}`}
      >
        <CardHeader>
          <div className={`w-12 h-12 rounded-xl ${c.iconBg} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-200`}>
            <Icon className={`h-6 w-6 ${c.iconColor}`} />
          </div>
          <CardTitle className="text-slate-900">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        {tags.length > 0 && (
          <div className="px-6 pb-6 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  );
}
