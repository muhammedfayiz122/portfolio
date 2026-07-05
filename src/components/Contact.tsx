"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { HiMail, HiUser, HiChat } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import toast from "react-hot-toast";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // Using Web3Forms — replace YOUR_ACCESS_KEY with your key from https://web3forms.com
      data.append("access_key", "YOUR_ACCESS_KEY");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();

      if (result.success) {
        toast.success("Message sent! I'll get back to you soon.", {
          style: {
            background: "#1a1a2e",
            color: "#e4e4e7",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        });
        form.reset();
      } else {
        throw new Error("Failed");
      }
    } catch {
      toast.error(
        "Something went wrong. Please email me directly.",
        {
          style: {
            background: "#1a1a2e",
            color: "#e4e4e7",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Contact
          </span>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Let&apos;s{" "}
            <span className="gradient-text">Work Together</span>
          </h2>
          <p className="mx-auto max-w-md text-sm text-muted">
            I&apos;m open to freelance opportunities, internships, and AI
            automation collaborations. If you&apos;re building something
            AI-driven or scalable — let&apos;s talk!
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 space-y-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted"
                >
                  <HiUser size={14} className="text-primary" />
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-muted/40 focus:border-primary/30 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted"
                >
                  <HiMail size={14} className="text-primary" />
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-muted/40 focus:border-primary/30 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted"
                >
                  <HiChat size={14} className="text-primary" />
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What's this about?"
                  className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-muted/40 focus:border-primary/30 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-muted/40 focus:border-primary/30 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>

          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            {/* Quick info cards */}
            <div className="glass rounded-2xl p-6">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
                Get in Touch
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <HiMail className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <p className="text-sm text-foreground">
                      Available via contact form
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <FaGithub className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">GitHub</p>
                    <a
                      href="https://github.com/muhammedfayiz122"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground hover:text-primary transition-colors"
                    >
                      muhammedfayiz122
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <FaLinkedin className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/in/muhammed-fayiz-7553ba22a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground hover:text-primary transition-colors"
                    >
                      Muhammed Fayiz
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability card */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <h4 className="text-sm font-semibold text-foreground">
                  Currently Available
                </h4>
              </div>
              <p className="text-xs text-muted leading-relaxed mb-4">
                Open to freelance projects, internships, and full-time
                opportunities in AI automation and backend engineering.
              </p>
              <a
                href="https://www.linkedin.com/in/muhammed-fayiz-7553ba22a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A66C2] py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                <FaLinkedin size={16} />
                Message me on LinkedIn
              </a>
            </div>

            {/* Response time */}
            <div className="glass rounded-2xl p-6 text-center">
              <p className="text-3xl font-bold gradient-text">&lt; 24h</p>
              <p className="mt-1 text-xs text-muted">
                Average response time
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
