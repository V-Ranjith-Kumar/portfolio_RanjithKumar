import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Github, Code2, Trophy, ArrowUpRight } from "lucide-react";

const profiles = [
  { name: "GitHub", handle: "@ranjithkumar", icon: Github, color: "from-purple-600 to-fuchsia-500", stats: [["Repos", "32"], ["Stars", "120"], ["Streak", "84d"]], href: "https://github.com" },
  { name: "LeetCode", handle: "ranjith_codes", icon: Code2, color: "from-violet-500 to-purple-700", stats: [["Solved", "320"], ["Rating", "1850"], ["Rank", "Knight"]], href: "https://leetcode.com" },
  { name: "SkillRack", handle: "ranjith.kumar", icon: Trophy, color: "from-fuchsia-500 to-purple-600", stats: [["Programs", "412"], ["Rank", "1245"], ["Badges", "18"]], href: "https://skillrack.com" },
  { name: "HackerRank", handle: "ranjith_dev", icon: Code2, color: "from-purple-700 to-violet-500", stats: [["Stars", "5★"], ["Certs", "4"], ["Score", "2410"]], href: "https://hackerrank.com" },
];

const CodingProfiles = () => (
  <div>
    <PageHeader
      eyebrow="Coding Profiles"
      title={<>Where I <span className="text-gradient">grind</span></>}
      description="Find me on these platforms — always sharpening the edge."
    />

    <section className="container pb-20 grid sm:grid-cols-2 gap-6">
      {profiles.map((p, i) => (
        <motion.a
          key={p.name}
          href={p.href}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
          whileHover={{ y: -8 }}
          className="group relative glass-strong rounded-3xl p-7 border border-white/10 hover:border-primary/50 transition-all overflow-hidden"
        >
          <div className={`absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gradient-to-br ${p.color} opacity-20 group-hover:opacity-50 blur-3xl transition-opacity duration-700`} />
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: [0, -6, 6, 0], scale: 1.1 }}
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} grid place-items-center text-primary-foreground shadow-[0_0_30px_hsl(var(--primary)/0.4)]`}
              >
                <p.icon size={26} />
              </motion.div>
              <div>
                <div className="font-display text-xl font-bold">{p.name}</div>
                <div className="text-sm text-muted-foreground">{p.handle}</div>
              </div>
            </div>
            <ArrowUpRight className="text-muted-foreground group-hover:text-primary transition-all duration-500 group-hover:rotate-45" size={20} />
          </div>

          <div className="relative mt-7 grid grid-cols-3 gap-3">
            {p.stats.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-background/40 p-3 border border-white/5">
                <div className="font-display font-bold text-lg text-gradient">{value}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
              </div>
            ))}
          </div>
        </motion.a>
      ))}
    </section>
  </div>
);

export default CodingProfiles;
