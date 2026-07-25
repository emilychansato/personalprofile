"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { Reveal } from "@/public/animations/Reveal";
import { useToast } from "@/components/ui/Toast";
import { LinkedinIcon } from "@/components/ui/icons/LinkedinIcon";
import { LocationPopup } from "@/components/ui/LocationPopup";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(2, "Please add a subject"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = { Mail, Linkedin: LinkedinIcon };

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactForm) => {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      setStatus("success");
      showToast("Message sent — thanks for reaching out!");
      reset();
      setTimeout(() => setStatus("idle"), 3000);
    } else {
      showToast("Something went wrong. Please try again.");
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    showToast("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        {/* "Archive Inquiry" card treatment, adapted from the Stitch mockup's
            contact section — same real fields, schema, and /api/contact
            submit logic as before, just framed like the rest of the archive. */}
        <div className="noise shadow-premium-lg relative border border-border-subtle bg-[#e8dcc8]/25 p-8 sm:p-12 lg:p-16">
          {/* Same beige as Hero's tab and the Speaking folder (#e8dcc8) —
              was burgundy, which didn't match any of the five Worlds Index
              colors either. */}
          <div className="folder-tab font-caption absolute -top-6 left-8 flex h-9 w-40 items-end bg-[#e8dcc8] px-4 pb-1.5 text-[10px] tracking-widest text-[#4a3d28] sm:left-12">
            Form // Inquiry
          </div>

          <Reveal>
            <span className="font-caption text-[11px] text-primary">Contact</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif mt-4 text-4xl text-foreground italic sm:text-5xl">Say hello.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-md text-foreground-muted">
              Whether it&apos;s about karate, school, or an opportunity — reach out and I&apos;ll get back to you.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal delay={0.1}>
              <div className="flex flex-row items-start gap-6">
                <div className="min-w-0">
                  <button
                    onClick={copyEmail}
                    className="group flex items-center gap-2 border-b border-border-strong pb-2 text-left text-lg text-foreground transition-colors hover:text-primary"
                  >
                    {profile.email}
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "check" : "copy"}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="text-foreground-subtle"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                      </motion.span>
                    </AnimatePresence>
                  </button>

                  <p className="mt-6 text-sm text-foreground-muted">{profile.location}</p>

                  <div className="mt-8 flex gap-5">
                    {socialLinks.map((link) => {
                      const Icon = iconMap[link.icon] ?? Mail;
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          aria-label={link.label}
                          className="flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-primary"
                        >
                          <Icon className="h-4 w-4" />
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>

                <LocationPopup caption={profile.location} className="mt-1" />
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <Field label="Name" error={errors.name?.message}>
                    <input
                      {...register("name")}
                      type="text"
                      placeholder="Your name"
                      className={inputClasses(!!errors.name)}
                    />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="you@example.com"
                      className={inputClasses(!!errors.email)}
                    />
                  </Field>
                </div>
                <Field label="Subject" error={errors.subject?.message}>
                  <input
                    {...register("subject")}
                    type="text"
                    placeholder="What's this about?"
                    className={inputClasses(!!errors.subject)}
                  />
                </Field>
                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Write your message..."
                    className={cn(inputClasses(!!errors.message), "resize-none")}
                  />
                </Field>

                <MagneticButton type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                  <AnimatePresence mode="wait" initial={false}>
                    {isSubmitting ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </motion.span>
                    ) : status === "success" ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Check className="h-4 w-4" />
                        Sent!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MagneticButton>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function inputClasses(hasError: boolean) {
  return cn(
    "w-full border-b bg-transparent py-2.5 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:outline-none",
    hasError ? "border-red-400 focus:border-red-400" : "border-border-strong focus:border-primary"
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-caption mb-2 block text-[10px] text-foreground-subtle">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 block text-xs text-red-500"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
