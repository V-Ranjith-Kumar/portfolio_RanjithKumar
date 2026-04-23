import { motion } from "framer-motion";
import { Download, FileText, Briefcase, GraduationCap, Award } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";

const sections = [
  {
    icon: GraduationCap,
    title: "Education",
    items: [
      { head: "R.M.K College of Engineering and Technology", sub: "Bachelor of Engineering · 2022 — Present" },
      { head: "Higher Secondary", sub: "Computer Science · 2020 — 2022" },
    ],
  },
  {
    icon: Briefcase,
    title: "Experience",
    items: [
      { head: "Frontend Developer · Freelance", sub: "Built responsive UIs with React, Tailwind & Framer Motion." },
      { head: "Open Source Contributor", sub: "Small contributions to JS & Python community projects." },
    ],
  },
  {
    icon: Award,
    title: "Achievements",
    items: [
      { head: "300+ DSA problems solved", sub: "Across LeetCode, SkillRack and HackerRank." },
      { head: "Hackathon Finalist", sub: "Built a real-time collaboration tool in 24h." },
    ],
  },
];

const Resume = () => {
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  const onDownload = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - r.left, y: e.clientY - r.top, id: Date.now() });
    setTimeout(() => setRipple(null), 700);
    // placeholder download
    window.print();
  };

  return (
    <div>
      <PageHeader
        eyebrow="Resume"
        title={<>The story <span className="text-gradient">on paper</span></>}
        description="A snapshot of my education, experience and what I've shipped."
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={onDownload}
            className="relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-purple text-primary-foreground font-semibold animate-pulse-glow hover:scale-[1.03] active:scale-95 transition-transform"
          >
            <Download size={18} />
            Download Resume
            {ripple && (
              <motion.span
                key={ripple.id}
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: 12, opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute rounded-full bg-white/40"
                style={{ left: ripple.x, top: ripple.y, width: 40, height: 40, marginLeft: -20, marginTop: -20 }}
              />
            )}
          </button>
        </motion.div>
      </PageHeader>

      <section className="container grid lg:grid-cols-5 gap-10 pb-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-2 lg:sticky lg:top-32 self-start"
        >
          <div className="glass-strong rounded-3xl p-8 aspect-[3/4] flex flex-col">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-purple grid place-items-center text-primary-foreground">
                <FileText />
              </div>
              <div>
                <div className="font-display text-xl font-bold">Ranjith_Kumar_CV.pdf</div>
                <div className="text-xs text-muted-foreground">Last updated · {new Date().toLocaleDateString()}</div>
              </div>
            </div>
            <div className="mt-8 space-y-3 flex-1">
              <div className="h-2 rounded bg-white/10 w-3/4" />
              <div className="h-2 rounded bg-white/10 w-full" />
              <div className="h-2 rounded bg-white/10 w-5/6" />
              <div className="h-2 rounded bg-primary/40 w-1/2 mt-6" />
              <div className="h-2 rounded bg-white/10 w-full" />
              <div className="h-2 rounded bg-white/10 w-4/5" />
              <div className="h-2 rounded bg-white/10 w-2/3" />
              <div className="h-2 rounded bg-primary/40 w-1/3 mt-6" />
              <div className="h-2 rounded bg-white/10 w-full" />
              <div className="h-2 rounded bg-white/10 w-3/4" />
            </div>
            <div className="mt-6 pt-6 border-t border-white/10 text-xs text-muted-foreground">
              PDF · 2 pages · 184 KB
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-3 space-y-10">
          {sections.map((s, si) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: si * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary grid place-items-center">
                  <s.icon size={18} />
                </div>
                <h2 className="font-display text-2xl font-bold">{s.title}</h2>
              </div>
              <div className="space-y-4">
                {s.items.map((it, ii) => (
                  <motion.div
                    key={it.head}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ii * 0.1 }}
                    className="glass rounded-2xl p-5 border-l-2 border-primary/40 hover:border-primary hover:bg-card/60 transition-all"
                  >
                    <div className="font-display font-semibold">{it.head}</div>
                    <div className="text-sm text-muted-foreground mt-1">{it.sub}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Resume;
