"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  Loader2,
  ExternalLink,
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[0-9+\- ]+$/, "Phone number may only contain digits, +, - or spaces"),
  email: z
    .union([z.string().email("Enter a valid email address"), z.literal("")])
    .optional(),
  course: z.string().min(1, "Please select a course you are interested in"),
  message: z.string().min(10, "Message should be at least 10 characters").max(500),
});

const courseOptions = [
  { value: "", label: "Select a course..." },
  { value: "class-9-10-science", label: "Class IX & X – Science" },
  { value: "class-9-10-commerce", label: "Class IX & X – Commerce" },
  { value: "class-11-12-science", label: "Class XI & XII – Science (FSc/ICS)" },
  { value: "class-11-12-commerce", label: "Class XI & XII – Commerce (I.Com)" },
  { value: "bcom", label: "B.Com" },
  { value: "english", label: "English Language Course" },
  { value: "other", label: "Other / General Inquiry" },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(contactSchema) });

  async function onSubmit(data) {
    setSubmitting(true);
    // Simulate async submission (replace with real API / Server Action later)
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form submitted:", data);
    setSubmitting(false);
    setSubmitted(true);
    reset();
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <Badge variant="emerald" className="mb-4">Get In Touch</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Location &amp; Contact
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Visit us in Green Town, Karachi — or reach out via phone, WhatsApp, or
            email. We&apos;d love to help you get started.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Map + contact details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[4/3] w-full">
              <iframe
                src="https://maps.google.com/maps?q=MC-851+Pathar+Road+Green+Town+Shah+Faisal+Colony+Karachi&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Farabi Coaching Centre Location"
              />
            </div>

            {/* Contact info cards */}
            <div className="flex flex-col gap-3">
              <ContactInfoItem
                icon={MapPin}
                color="emerald"
                label="Address"
                value="MC-851, Pathar Road (Pather Road), Green Town, Shah Faisal Colony / Korangi Town, Karachi, Sindh, Pakistan."
                href="https://maps.app.goo.gl/oGgcmdL6jRLf9xkRA"
                linkLabel="Open in Google Maps"
              />
              <ContactInfoItem
                icon={Phone}
                color="blue"
                label="Phone / WhatsApp"
                value="+92-333-3737490"
                href="tel:+923119178729"
              />
              <ContactInfoItem
                icon={Mail}
                color="amber"
                label="Email"
                value="shr.script@gmail.com"
                href="mailto:shr.script@gmail.com"
              />
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/923119178729"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1FB855] text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              <MessageSquare className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8"
          >
            {submitted ? (
              <SuccessState onReset={() => setSubmitted(false)} />
            ) : (
              <>
                <h3 className="text-xl font-bold text-slate-900 mb-6">
                  Send Us a Message
                </h3>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
                  {/* Name */}
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="e.g. Ahmed Khan"
                      error={!!errors.name}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="e.g. 0333-3737490"
                      error={!!errors.phone}
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="email">Email Address (optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="e.g. student@email.com"
                      error={!!errors.email}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Course */}
                  <div>
                    <Label htmlFor="course">Course Interested In *</Label>
                    <Select
                      id="course"
                      error={!!errors.course}
                      {...register("course")}
                    >
                      {courseOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </Select>
                    {errors.course && (
                      <p className="mt-1 text-xs text-red-600">{errors.course.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your requirements, preferred timings, or any questions..."
                      rows={4}
                      error={!!errors.message}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    size="lg"
                    className="w-full mt-1"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>

                  <p className="text-center text-xs text-slate-400">
                    We typically respond within a few hours during working days.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({ icon: Icon, color, label, value, href, linkLabel }) {
  const colorMap = {
    emerald: "bg-emerald-100 text-emerald-600",
    blue: "bg-blue-100 text-blue-600",
    amber: "bg-amber-100 text-amber-600",
  };

  return (
    <div className="flex items-start gap-4 bg-white rounded-xl border border-slate-200 p-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorMap[color] ?? colorMap.emerald}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="text-sm text-slate-800 hover:text-emerald-600 transition-colors break-words"
          >
            {value}
            {linkLabel && (
              <span className="ml-1 inline-flex items-center gap-0.5 text-emerald-600 text-xs font-medium">
                – {linkLabel}
                <ExternalLink className="h-3 w-3" />
              </span>
            )}
          </a>
        ) : (
          <p className="text-sm text-slate-800 break-words">{value}</p>
        )}
      </div>
    </div>
  );
}

function SuccessState({ onReset }) {
  return (
    <div className="flex flex-col items-center text-center gap-5 py-10">
      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
        <CheckCircle2 className="h-9 w-9 text-emerald-600" />
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
        <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
          Thank you for reaching out. We&apos;ll get back to you shortly. You can also
          reach us directly on WhatsApp for a faster response.
        </p>
      </div>
      <a
        href="https://wa.me/923119178729"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1FB855] transition-colors"
      >
        <MessageSquare className="h-4 w-4" />
        Continue on WhatsApp
      </a>
      <button
        onClick={onReset}
        className="text-sm text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
      >
        Send another message
      </button>
    </div>
  );
}
