import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Code2, Database, Globe, Layers, Sparkles, Wrench } from "lucide-react";

const skills = [
  { name: "Java", level: 88 },
  { name: "Python", level: 82 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "React + Tailwind", level: 90 },
  { name: "HTML / CSS", level: 95 },
  { name: "SQL / Databases", level: 75 },
  { name: "Problem Solving / DSA", level: 86 },
  { name: "Git & Collaboration", level: 80 },
];

const tech = [
  { icon: Code2, label: "Java" }, { icon: Globe, label: "React" },
  { icon: Sparkles, label: "Python" }, { icon: Layers, label: "Tailwind" },
  { icon: Database, label: "SQL" }, { icon: Wrench, label: "Git" },
];

const Counter = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (val) => setV(Math.round(val)) });
    return () => ctrl.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
};

const Bar = ({ name, level, i }: { name: string; level: number; i: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref}>
      <div className="flex justify-between mb-2">
        <span className="font-medium">{name}</span>
        <span className="text-primary font-display font-bold">
          {inView ? <Counter to={level} suffix="%" /> : "0%"}
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.4, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
          className="h-full bg-gradient-purple rounded-full shadow-[0_0_15px_hsl(var(--primary)/0.6)]"
        />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Skills"
        title={<>Tools of <span className="text-gradient">the trade</span></>}
        description="Languages, frameworks and ideas I use to build."
      />

      <section className="container pb-12 grid sm:grid-cols-3 gap-4 max-w-3xl">
        {[
          { v: 20, s: "+", l: "Projects shipped" },
          { v: 300, s: "+", l: "DSA problems solved" },
          { v: 6, s: "+", l: "Languages / Frameworks" },
        ].map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-strong rounded-2xl p-6 text-center"
          >
            <div className="font-display text-4xl md:text-5xl font-bold text-gradient">
              <Counter to={s.v} suffix={s.s} />
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.l}</div>
          </motion.div>
        ))}
      </section>

      <section className="container pb-12 grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          {skills.map((s, i) => (
            <Bar key={s.name} name={s.name} level={s.level} i={i} />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {tech.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 220 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="aspect-square glass-strong rounded-2xl grid place-items-center hover:border-primary/40 transition-colors animate-float"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <div className="flex flex-col items-center gap-2 text-primary">
                <t.icon size={28} />
                <span className="text-xs font-medium text-foreground">{t.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skills;
