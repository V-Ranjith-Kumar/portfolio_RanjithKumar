import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/resume", label: "Resume" },
  { to: "/articles", label: "Articles" },
  { to: "/profiles", label: "Coding" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className={`container flex items-center justify-between ${scrolled ? "glass-strong rounded-2xl" : ""} px-5 py-2`}>
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9 grid place-items-center">
              <div className="absolute inset-0 rounded-lg bg-gradient-purple opacity-80 group-hover:opacity-100 blur-md transition-opacity" />
              <div className="relative w-full h-full rounded-lg bg-gradient-purple grid place-items-center font-display font-bold text-primary-foreground">
                R
              </div>
            </div>
            <span className="font-display font-bold tracking-tight text-lg hidden sm:block">
              Ranjith<span className="text-primary">.</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.to;
              return (
                <Link key={l.to} to={l.to} className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary/15 border border-primary/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative ${active ? "text-foreground" : ""}`}>{l.label}</span>
                </Link>
              );
            })}
          </nav>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center px-5 py-2 rounded-full bg-gradient-purple text-primary-foreground text-sm font-semibold shadow-[0_0_25px_hsl(var(--primary)/0.5)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.7)] transition-shadow"
          >
            Hire Me
          </Link>

          <button
            aria-label="Open menu"
            className="lg:hidden w-10 h-10 grid place-items-center rounded-full glass"
            onClick={() => setOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-background/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="absolute right-0 top-0 h-full w-[78%] max-w-sm glass-strong p-8 flex flex-col"
            >
              <div className="flex justify-end">
                <button onClick={() => setOpen(false)} aria-label="Close" className="w-10 h-10 grid place-items-center rounded-full glass">
                  <X size={20} />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <Link
                      to={l.to}
                      className={`block px-4 py-3 rounded-xl text-lg font-display font-semibold ${
                        pathname === l.to ? "bg-primary/15 text-foreground border border-primary/30" : "text-muted-foreground"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <Link
                to="/contact"
                className="mt-auto inline-flex justify-center items-center px-5 py-3 rounded-full bg-gradient-purple text-primary-foreground font-semibold animate-pulse-glow"
              >
                Hire Me
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
