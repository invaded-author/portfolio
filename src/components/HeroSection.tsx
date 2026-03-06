import { Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Download, Mail } from "lucide-react";
import Globe3D from "./Globe3D";
import TerminalText from "./TerminalText";
import profilePhoto from "@/assets/profile-photo.png";

const FULL_NAME = "Aryan Singh";

const HeroSection = () => {
  const [displayedName, setDisplayedName] = useState("");
  const [doneTyping, setDoneTyping] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayedName("");
    setDoneTyping(false);
    const interval = setInterval(() => {
      i++;
      setDisplayedName(FULL_NAME.slice(0, i));
      if (i >= FULL_NAME.length) {
        clearInterval(interval);
        setDoneTyping(true);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center pt-20">
        <div className="space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src={profilePhoto}
              alt="Aryan Singh"
              className="w-28 h-28 rounded-full border-2 border-primary/40 mb-6 object-cover"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              style={{ boxShadow: "0 0 30px hsl(180 100% 50% / 0.2)" }}
            />
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold tracking-tight glow-text-strong">
              {displayedName}
              <span
                className={`inline-block w-[4px] h-[0.85em] ml-1 align-middle bg-primary ${
                  doneTyping ? "animate-pulse" : ""
                }`}
                style={
                  doneTyping
                    ? { animation: "cursor-blink 1.2s step-end infinite" }
                    : undefined
                }
              />
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-muted-foreground font-mono mt-3"
            >
              Cybersecurity Analyst | Offensive Security | Automation Builder
            </motion.p>
          </motion.div>

          <TerminalText />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-3 pt-4"
          >
            <button onClick={() => scrollTo("projects")} className="cyber-btn px-6 py-3 rounded-lg font-mono text-sm text-primary hover:text-primary-foreground hover:bg-primary/20 transition-all">
              View Projects
            </button>
            <a href="https://github.com/invaded-author" target="_blank" rel="noopener noreferrer" className="cyber-btn px-6 py-3 rounded-lg font-mono text-sm text-foreground/80 flex items-center gap-2">
              <Github size={16} /> GitHub
            </a>
            <a href="/https://github.com/aryanresume.pdf" download className="cyber-btn px-6 py-3 rounded-lg font-mono text-sm text-foreground/80 flex items-center gap-2">
              <Download size={16} /> Resume
            </a>
            <button onClick={() => scrollTo("contact")} className="cyber-btn px-6 py-3 rounded-lg font-mono text-sm text-foreground/80 flex items-center gap-2">
              <Mail size={16} /> Contact
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-[400px] lg:h-[500px] hidden lg:block"
        >
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono text-sm">Loading globe...</div>}>
            <Globe3D />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
