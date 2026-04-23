import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const PageHeader = ({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) => (
  <header className="container pt-32 pb-12 text-center">
    {eyebrow && (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-xs font-medium uppercase tracking-[0.2em] text-primary mb-6"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
        {eyebrow}
      </motion.div>
    )}
    <motion.h1
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7 }}
      className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
    >
      {title}
    </motion.h1>
    {description && (
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
      >
        {description}
      </motion.p>
    )}
    {children}
  </header>
);
