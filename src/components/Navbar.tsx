import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import image1 from "@/assets/image1.png";
import image2 from "@/assets/image2.png";
import image3 from "@/assets/image3.png";

const navItems = ["About", "Skills", "Projects", "Tools", "GitHub", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-[auto_1fr] items-center gap-12">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-1"
          aria-label="Scroll to top"
        >
          <img src={image1} alt="AS Logo 1" className="w-10 h-10 object-cover object-center rounded-lg logo-glow shrink-0" />
          <img src={image2} alt="AS Logo 2" className="w-10 h-10 object-cover object-center rounded-lg logo-glow shrink-0" />
          <img src={image3} alt="AS Logo 3" className="w-10 h-10 object-cover object-center rounded-lg logo-glow shrink-0" />
        </button>
        <div className="hidden md:flex items-center justify-end gap-8">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="cyber-btn px-4 py-2 rounded text-sm font-mono text-foreground/80 hover:text-primary transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
