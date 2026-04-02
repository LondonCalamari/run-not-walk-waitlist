"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const services = [
  {
    num: "01",
    title: "AI PRODUCT PHOTOGRAPHY",
    body: "One product. Twenty scenes. Campaign-ready in 48 hours. No studio, no stylist, no waiting.",
  },
  {
    num: "02",
    title: "VIDEO & MOTION",
    body: "Scroll-stopping video for social, digital and broadcast. Brief Monday. Live Wednesday.",
  },
  {
    num: "03",
    title: "BRAND CREATIVE",
    body: "Logos, design systems and brand assets built for the AI era — priced for the real world.",
  },
];

type Status = "idle" | "loading" | "success" | "error";

export default function WaitlistPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading" || status === "success") return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F4F0] flex flex-col">

      {/* ── NAV ──────────────────────────────────────────────────────────────── */}
      <header className="px-6 lg:px-12 py-6 flex items-center justify-between border-b border-[#D5D1CB]">
        <div className="flex flex-col leading-none gap-0.5">
          <span className="font-brand text-lg tracking-[0.15em] text-[#1A1614]">
            RUN <span className="text-[#FE7F2D]">NOT</span> WALK
          </span>
          <span className="font-mono text-[0.48rem] tracking-[0.22em] uppercase text-[#6B6560]">
            AI Creative Studio
          </span>
        </div>
        <a
          href="mailto:hello@runnotwalk.studio"
          className="hidden sm:block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-[#6B6560] hover:text-[#FE7F2D] transition-colors duration-200"
        >
          hello@runnotwalk.studio
        </a>
      </header>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="flex-1 flex flex-col justify-center px-6 lg:px-12 py-24 lg:py-32 border-b border-[#D5D1CB]">
        <div className="max-w-[1100px]">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-[#FE7F2D]" />
            <span className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-[#FE7F2D]">
              Now Accepting Waitlist Applications
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
            className="font-brand text-[clamp(5rem,14vw,15rem)] leading-[0.87] tracking-[0.02em] text-[#1A1614] mb-8"
          >
            THE WORLD&apos;S<br />
            FASTEST AI<br />
            CREATIVE<br />
            STUDIO.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="font-editorial italic text-[clamp(1rem,1.8vw,1.5rem)] text-[#6B6560] max-w-lg leading-[1.5]"
          >
            Brief in. Campaign out. 48 hours. We give boutique brands the visual
            firepower of a $500K creative budget — without the photoshoot.
          </motion.p>

        </div>
      </section>

      {/* ── WHAT WE DO ───────────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 py-20 border-b border-[#D5D1CB]">
        <div className="max-w-[1100px]">

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-[#6B6560] mb-12"
          >
            What We Do
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D5D1CB]">
            {services.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                className="bg-[#F5F4F0] p-8"
              >
                <p
                  className="font-brand leading-none mb-2 select-none text-[#1A1614]"
                  style={{ fontSize: "3.5rem", opacity: 0.05 }}
                >
                  {s.num}
                </p>
                <h3 className="font-brand text-xl tracking-[0.04em] text-[#FE7F2D] mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-[#6B6560] leading-[1.85]">{s.body}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── WAITLIST FORM ────────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 py-24 border-b-[3px] border-[#FE7F2D]">
        <div className="max-w-[680px]">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-[#FE7F2D] mb-6">
              Join the Waitlist
            </p>
            <h2 className="font-brand text-[clamp(3rem,7vw,7rem)] leading-[0.88] tracking-[0.02em] text-[#1A1614] mb-4">
              GET EARLY<br />ACCESS.
            </h2>
            <p className="text-sm text-[#6B6560] leading-[1.85] mb-10 max-w-md">
              We&apos;re onboarding a small number of brands to start. Join the waitlist
              and we&apos;ll reach out when your spot is ready.
            </p>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="flex items-center gap-4 bg-[#FE7F2D] px-7 py-5"
                >
                  <div className="w-8 h-8 rounded-full bg-[#080808] flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#FE7F2D]" />
                  </div>
                  <div>
                    <p className="font-mono text-[0.62rem] tracking-[0.18em] uppercase text-[#080808] font-medium">
                      You&apos;re on the list.
                    </p>
                    <p className="text-xs text-[#080808] opacity-60 mt-0.5">
                      We&apos;ll be in touch when your spot is ready.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="name"
                        className="font-mono text-[0.56rem] tracking-[0.2em] uppercase text-[#6B6560]"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="bg-transparent border border-[#D5D1CB] px-4 py-3 text-sm text-[#1A1614] placeholder:text-[#A09A95] focus:outline-none focus:border-[#FE7F2D] transition-colors duration-200"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="email"
                        className="font-mono text-[0.56rem] tracking-[0.2em] uppercase text-[#6B6560]"
                      >
                        Email <span className="text-[#FE7F2D]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="hello@yourbrand.com"
                        className="bg-transparent border border-[#D5D1CB] px-4 py-3 text-sm text-[#1A1614] placeholder:text-[#A09A95] focus:outline-none focus:border-[#FE7F2D] transition-colors duration-200"
                      />
                    </div>
                  </div>

                  {status === "error" && (
                    <p className="font-mono text-[0.56rem] tracking-[0.15em] uppercase text-[#FF2D2D]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FE7F2D] text-[#080808] font-mono text-[0.68rem] tracking-[0.2em] uppercase hover:bg-[#1A1614] hover:text-[#F5F4F0] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed self-start"
                  >
                    {status === "loading" ? (
                      "Submitting…"
                    ) : (
                      <>
                        Join the Waitlist
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer className="px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-[#6B6560]">
          &copy; {new Date().getFullYear()} Run Not Walk Studio. All rights reserved.
        </p>
        <p className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-[#6B6560]">
          runnotwalk.studio &middot; Australia
        </p>
      </footer>

    </main>
  );
}
