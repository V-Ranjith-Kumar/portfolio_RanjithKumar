import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

interface Project {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  cover: string;
  live?: string;
  repo?: string;
}

const projects: Project[] = [
  {
    title: "Devil Portfolio",
    tagline: "Cinematic dark portfolio",
    description: "A motion-rich React + Three.js portfolio with particle interactions, lazy 3D scenes and cinematic page transitions.",
    tags: ["React", "Framer", "Three.js", "Tailwind"],
    cover: "linear-gradient(135deg, #7f00ff, #a855f7, #0a0a0a)",
    live: "#",
    repo: "#",
  },
  {
    title: "TaskForge",
    tagline: "Java task manager",
    description: "Multi-user task management built in Java with a clean Swing UI and a SQLite-backed storage layer.",
    tags: ["Java", "Swing", "SQLite"],
    cover: "linear-gradient(135deg, #1e1e3f, #7f00ff, #c084fc)",
    repo: "#",
  },
  {
    title: "PyScraper",
    tagline: "News aggregator in Python",
    description: "Async Python scraper that aggregates news headlines, deduplicates and ranks them by sentiment.",
    tags: ["Python", "asyncio", "BeautifulSoup"],
    cover: "linear-gradient(135deg, #0a0a0a, #5b21b6, #a855f7)",
    repo: "#",
  },
  {
    title: "GlowUI Kit",
    tagline: "Component library",
    description: "Accessible React components with Tailwind, designed around a glow-first aesthetic and dark themes.",
    tags: ["React", "Tailwind", "Storybook"],
    cover: "linear-gradient(135deg, #2e1065, #7c3aed, #f0abfc)",
    live: "#",
  },
  {
    title: "AlgoVault",
    tagline: "DSA companion",
    description: "Personal vault of 300+ solved DSA problems with explanations, time complexity and practice mode.",
    tags: ["Next.js", "MDX", "Prisma"],
    cover: "linear-gradient(135deg, #0a0a0a, #6d28d9, #c084fc)",
    repo: "#",
  },
  {
    title: "MoodCanvas",
    tagline: "Sentiment art generator",
    description: "Generative art that responds to typed mood — turning words into purple-tinged generative compositions.",
    tags: ["Canvas", "JS", "AI"],
    cover: "linear-gradient(135deg, #1a0033, #a855f7, #ffffff)",
    live: "#",
  },
];

const TiltCard = ({ p, onOpen }: { p: Project; onOpen: () => void }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onOpen}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      whileHover={{ y: -6 }}
      className="group relative text-left rounded-3xl overflow-hidden glass-strong border border-white/10 hover:border-primary/50 transition-colors"
    >
      <div className="aspect-[4/3] relative overflow-hidden" style={{ background: p.cover }}>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-glow" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5" style={{ transform: "translateZ(40px)" }}>
          {p.tags.slice(0, 2).map((t) => (
            <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full glass border border-white/15 text-foreground/90">{t}</span>
          ))}
        </div>
      </div>
      <div className="p-5" style={{ transform: "translateZ(20px)" }}>
        <div className="text-xs uppercase tracking-[0.2em] text-primary">{p.tagline}</div>
        <div className="mt-2 font-display text-xl font-bold">{p.title}</div>
        <div className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.description}</div>
      </div>
    </motion.button>
  );
};

const Projects = () => {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Projects"
        title={<>Things I've <span className="text-gradient">summoned</span></>}
        description="A small selection of products, experiments and side quests."
      />

      <section className="container pb-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1200px]">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.07 }}
          >
            <TiltCard p={p} onOpen={() => setActive(p)} />
          </motion.div>
        ))}
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center p-4"
            onClick={() => setActive(null)}
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.92 }}
              transition={{ type: "spring", damping: 22, stiffness: 220 }}
              className="relative z-10 max-w-2xl w-full glass-strong rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video relative" style={{ background: active.cover }}>
                <button
                  aria-label="Close"
                  onClick={() => setActive(null)}
                  className="absolute top-4 right-4 w-10 h-10 grid place-items-center rounded-full glass border border-white/15"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-8">
                <div className="text-xs uppercase tracking-[0.2em] text-primary">{active.tagline}</div>
                <h3 className="mt-2 font-display text-3xl font-bold">{active.title}</h3>
                <p className="mt-3 text-muted-foreground">{active.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tags.map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full glass border border-white/10">{t}</span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  {active.live && (
                    <a href={active.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-purple text-primary-foreground font-semibold">
                      <ExternalLink size={16} /> Live
                    </a>
                  )}
                  {active.repo && (
                    <a href={active.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/10">
                      <Github size={16} /> Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
