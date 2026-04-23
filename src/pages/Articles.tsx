import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Clock, ArrowUpRight } from "lucide-react";

const articles = [
  { title: "Why I love dark interfaces (and the math behind them)", date: "Mar 2025", read: "6 min", tag: "Design", cover: "linear-gradient(135deg, #4c0080, #a855f7)" },
  { title: "From Java OOP to React hooks — patterns that actually transfer", date: "Feb 2025", read: "9 min", tag: "Engineering", cover: "linear-gradient(135deg, #1a0033, #c084fc, #ffffff)" },
  { title: "Animating UIs without killing the framerate", date: "Jan 2025", read: "5 min", tag: "Animation", cover: "linear-gradient(135deg, #0a0a0a, #7f00ff)" },
  { title: "Solving 100 DSA problems in 30 days — what actually stuck", date: "Dec 2024", read: "7 min", tag: "DSA", cover: "linear-gradient(135deg, #2e1065, #f0abfc)" },
  { title: "Tailwind tokens that scale: my devil-themed design system", date: "Nov 2024", read: "8 min", tag: "Design", cover: "linear-gradient(135deg, #5b21b6, #c084fc)" },
  { title: "Python web scraping — the ethical way", date: "Oct 2024", read: "6 min", tag: "Python", cover: "linear-gradient(135deg, #0a0a0a, #6d28d9, #a855f7)" },
];

const Articles = () => (
  <div>
    <PageHeader
      eyebrow="Articles"
      title={<>Notes from the <span className="text-gradient">underworld</span></>}
      description="Long-form thoughts on code, design and the in-between."
    />

    <section className="container pb-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((a, i) => (
        <motion.article
          key={a.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
          whileHover={{ y: -6 }}
          className="group glass-strong rounded-3xl overflow-hidden border border-white/10 hover:border-primary/40 transition-colors cursor-pointer"
        >
          <div className="aspect-video relative overflow-hidden" style={{ background: a.cover }}>
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            <span className="absolute top-4 left-4 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full glass border border-white/15">
              {a.tag}
            </span>
            <ArrowUpRight className="absolute top-4 right-4 text-foreground/80 transition-transform duration-500 group-hover:rotate-45" size={20} />
          </div>
          <div className="p-6">
            <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">{a.title}</h3>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>{a.date}</span>
              <span className="inline-flex items-center gap-1"><Clock size={12} /> {a.read}</span>
            </div>
          </div>
        </motion.article>
      ))}
    </section>
  </div>
);

export default Articles;
