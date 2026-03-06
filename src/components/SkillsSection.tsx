import { motion } from "framer-motion";

const skillCategories = [
  { title: "Cybersecurity", skills: ["Penetration Testing", "OSINT", "Network Security", "Digital Forensics", "Linux Hardening"] },
  { title: "Programming", skills: ["Python", "SQL", "Bash"] },
  { title: "Security Tools", skills: ["Kali Linux", "Metasploit", "Burp Suite", "Nmap", "Masscan"] },
  { title: "Technologies", skills: ["GitHub", "Automation Scripts", "IoT Security"] },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 relative">
    <div className="max-w-6xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-orbitron font-bold glow-text mb-12"
      >
        <span className="text-primary">&gt;</span> Skills
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.1 }}
            className="cyber-btn rounded-xl p-6 group"
          >
            <h3 className="text-primary font-orbitron text-lg font-semibold mb-4">{cat.title}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="px-3 py-1.5 rounded-md bg-primary/10 border border-primary/20 text-foreground/80 text-sm font-mono cursor-default hover:border-primary/50 hover:shadow-[0_0_10px_hsl(180_100%_50%/0.2)] transition-all"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
