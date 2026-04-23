import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Code, Cpu } from "lucide-react";
import { GradientBlobs } from "@/components/GradientBlobs";
import { ParticleField } from "@/components/ParticleField";
import { SocialDock } from "@/components/SocialDock";

const Floating3D = lazy(() => import("@/components/Floating3D").then(m => ({ default: m.Floating3D })));

const word = (text: string) =>
  text.split(" ").map((w, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
      transition={{ delay: 0.3 + i * 0.08, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className="inline-block mr-3"
    >
      {w}
    </motion.span>
  ));

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-hero pt-24">
      <GradientBlobs />
      <div className="absolute inset-0 opacity-60">
        <ParticleField density={70} />
      </div>
      <div className="absolute inset-0 hidden md:block opacity-90">
        <Suspense fallback={null}>
          <Floating3D />
        </Suspense>
      </div>

      <div className="container relative z-10 grid lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-6rem)] py-12">
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-xs uppercase tracking-[0.2em] text-primary mb-8"
          >
            <Sparkles size={12} />
            Available for opportunities
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight">
            {word("Hi, I'm Ranjith Kumar V")}
          </h1>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-5 text-xl md:text-2xl font-semibold text-primary tracking-wide"
          >
            Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed"
          >
            I'm <span className="text-foreground font-semibold">Ranjith Kumar V</span>, a full stack developer
            from R.M.K College of Engineering crafting motion-rich interfaces with Java, Python,
            React, and modern web technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/cta"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-purple text-primary-foreground font-semibold animate-pulse-glow"
            >
              <span className="relative z-10">Hire Me</span>
              <ArrowRight size={18} className="relative z-10 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass border border-white/10 hover:border-primary/40 transition-colors text-foreground font-medium"
            >
              View Work
            </Link>
            <div className="ml-2">
              <SocialDock />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mt-14 grid grid-cols-3 gap-4 max-w-md"
          >
            {[
              { k: "20+", v: "Projects" },
              { k: "3+", v: "Years" },
              { k: "10+", v: "Tech Stack" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4">
                <div className="font-display text-2xl font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="lg:col-span-4 hidden lg:flex flex-col gap-3 relative">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-strong rounded-2xl p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 grid place-items-center text-primary">
                <Code size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold">Currently building</div>
                <div className="text-xs text-muted-foreground">Devil Portfolio v3</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75 }}
            className="glass-strong rounded-2xl p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/15 grid place-items-center text-accent">
                <Cpu size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold">Stack of choice</div>
                <div className="text-xs text-muted-foreground">React · Java · Python</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="glass-strong rounded-2xl p-5"
          >
            <div className="text-xs text-muted-foreground">Status</div>
            <div className="mt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-semibold">Open to collaborate</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground tracking-[0.3em] uppercase">
        scroll
      </div>
    </section>
  );
};

export default Hero;
