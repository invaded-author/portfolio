import { motion } from "framer-motion";

const tools = [
  { name: "ExtionDdos", purpose: "DDoS simulation for stress testing", tech: "Python", disclaimer: "For ethical penetration testing only." },
  { name: "ExtionRansomCreator", purpose: "Ransomware simulation tool", tech: "Python", disclaimer: "Educational & research use only." },
  { name: "ExtionGLT", purpose: "Global threat logging system", tech: "Bash", disclaimer: "Ethical monitoring purposes." },
  { name: "ExMap", purpose: "Network mapping & reconnaissance", tech: "JavaScript", disclaimer: "Authorized use required." },
];

const ToolsSection = () => (
  <section id="tools" className="py-24 relative">
    <div className="max-w-6xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-orbitron font-bold glow-text mb-12"
      >
        <span className="text-primary">&gt;</span> Cybersecurity Tools
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="cyber-btn rounded-xl p-6 font-mono"
          >
            <div className="text-muted-foreground text-xs mb-2">root@kali:~$</div>
            <h3 className="text-primary font-bold text-lg mb-3">{tool.name}</h3>
            <div className="space-y-1 text-sm">
              <p className="text-foreground/70"><span className="text-accent">purpose:</span> {tool.purpose}</p>
              <p className="text-foreground/70"><span className="text-accent">tech:</span> {tool.tech}</p>
              <p className="text-destructive/80 text-xs mt-2">⚠ {tool.disclaimer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ToolsSection;
