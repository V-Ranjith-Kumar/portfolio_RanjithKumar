import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { GradientBlobs } from "@/components/GradientBlobs";

const CTA = () => {
  return (
    <section className="relative min-h-screen grid place-items-center overflow-hidden bg-gradient-hero">
      <GradientBlobs />

      {/* Pulsing rings */}
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-primary/30"
            style={{ width: 200, height: 200 }}
            animate={{ scale: [1, 4], opacity: [0.6, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 1, ease: "easeOut" }}
          />
        ))}
      </div>

      <div className="container relative z-10 text-center max-w-3xl py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-xs uppercase tracking-[0.2em] text-primary mb-8"
        >
          <Sparkles size={12} /> Let's build something
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]"
        >
          Got a wild <br />
          <span className="text-gradient animate-gradient bg-gradient-purple bg-[length:200%_200%]">
            idea in mind?
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-lg text-muted-foreground max-w-xl mx-auto"
        >
          Let's turn it into a product that makes people stop scrolling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="mt-14 inline-block"
        >
          <Link to="/contact" className="group relative inline-block">
            <span className="absolute -inset-6 bg-gradient-purple opacity-50 blur-3xl rounded-full group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow" />
            <motion.span
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 14 }}
              className="relative inline-flex items-center gap-3 px-12 py-6 rounded-full bg-gradient-purple text-primary-foreground font-display font-bold text-xl md:text-2xl shadow-[0_0_60px_hsl(var(--primary)/0.7)]"
            >
              Hire Me
              <ArrowRight className="transition-transform group-hover:translate-x-2" />
            </motion.span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
        >
          <span>⚡ Replies within 24h</span>
          <span>🌍 Open worldwide</span>
          <span>🤝 Freelance & full-time</span>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
