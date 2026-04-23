import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useQuery } from "@tanstack/react-query";

interface Project {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  cover: string;
  repo: string;
}

interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  topics?: string[];
  language: string | null;
  fork: boolean;
}

const toProject = (repo: GithubRepo): Project => ({
  title: repo.name.replace(/-/g, " "),
  tagline: repo.language ? `${repo.language} repository` : "GitHub repository",
  description: repo.description || "Explore this GitHub project by Ranjith Kumar V.",
  tags: (repo.topics?.length ? repo.topics.slice(0, 3) : [repo.language || "Code"]).filter(Boolean),
  cover: `https://opengraph.githubassets.com/1/V-Ranjith-Kumar/${repo.name}`,
  repo: repo.html_url,
});

const TiltCard = ({ p, onOpen }: { p: Project; onOpen: () => void }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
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
      <div className="aspect-[4/3] relative overflow-hidden bg-black/50">
        <img
          src={p.cover}
          alt={`${p.title} project`}
          loading="lazy"
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
        />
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
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["github-projects", "V-Ranjith-Kumar"],
    queryFn: async (): Promise<Project[]> => {
      const response = await fetch("https://api.github.com/users/V-Ranjith-Kumar/repos?sort=updated&per_page=12");
      if (!response.ok) throw new Error("Failed to fetch GitHub projects");
      const repos: GithubRepo[] = await response.json();
      return repos.filter((repo) => !repo.fork).map(toProject);
    },
    staleTime: 1000 * 60 * 10,
  });

  return (
    <div>
      <PageHeader
        eyebrow="Projects"
        title={<>Things I've <span className="text-gradient">summoned</span></>}
        description="A small selection of products, experiments and side quests."
      />

      <section className="container pb-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1200px]">
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-3xl glass-strong h-[20rem] animate-pulse" />
          ))}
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
              <div className="aspect-video relative bg-black/50">
                <img src={active.cover} alt={`${active.title} preview`} className="w-full h-full object-cover" />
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
                  <a href={active.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-purple text-primary-foreground font-semibold">
                    <Github size={16} /> GitHub
                  </a>
                  <a href={active.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/10">
                    <ExternalLink size={16} /> Open Repo
                  </a>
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
