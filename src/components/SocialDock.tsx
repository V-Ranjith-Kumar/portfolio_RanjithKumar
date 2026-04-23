import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/V-Ranjith-Kumar", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ranjith-kumar-v-10915b34a/", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com/u/RANJITH_KUMAR777/", label: "LeetCode" },
  { icon: Mail, href: "mailto:v.ranjithkumar.cs@gmail.com", label: "Email" },
];

export const SocialDock = ({ vertical = false }: { vertical?: boolean }) => (
  <ul className={`flex ${vertical ? "flex-col" : "flex-row"} gap-3`}>
    {socials.map((s, i) => (
      <motion.li
        key={s.label}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 260 }}
      >
        <a
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className="group relative w-11 h-11 grid place-items-center rounded-full glass border border-white/10 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-purple opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-500" />
          <motion.span
            className="relative"
            whileHover={{ scale: 1.2, y: -4, rotate: [0, -8, 8, 0] }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
          >
            <s.icon size={18} />
          </motion.span>
        </a>
      </motion.li>
    ))}
  </ul>
);
