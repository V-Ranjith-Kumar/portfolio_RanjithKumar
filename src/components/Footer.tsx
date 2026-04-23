import { Link } from "react-router-dom";
import { SocialDock } from "./SocialDock";

export const Footer = () => (
  <footer className="relative mt-20 border-t border-white/5">
    <div className="container py-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <div className="font-display font-bold text-xl">
          Ranjith Kumar V<span className="text-primary">.</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Crafted with code, caffeine & a touch of devilry · © {new Date().getFullYear()}
        </p>
      </div>
      <SocialDock />
      <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
        v.ranjithkumar.cs@gmail.com
      </Link>
    </div>
  </footer>
);
