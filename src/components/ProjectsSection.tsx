import { motion } from "framer-motion";
import { Github } from "lucide-react";

const projects = [
  { title: "Shreya – AI Voice Assistant", tech: "Python", desc: "AI voice assistant that performs automation tasks and system commands using speech recognition.", github: "https://github.com/invaded-author/shreya" },
  { title: "DealQuick – E-commerce Intelligence Platform", tech: "Python, Web Technologies", desc: "Aggregates product prices and global discounts from multiple marketplaces.", github: "https://github.com/invaded-author/DealQuick" },
  { title: "Advanced Project Structure Generator", tech: "HTML, JavaScript", desc: "Automatically generates project directory structures with customizable files.", github: "https://github.com/invaded-author/Advance-project-structure-generator-" },
  { title: "Wi-Fi Sniffer IoT Prototype", tech: "Network Security, IoT", desc: "Prototype device used for monitoring wireless network activity in controlled testing environments.", github: "https://github.com/extioninfotech/extionglt" },
  { title: "Cybersecurity Tools Suite", tech: "Python, Bash, JavaScript", desc: "Collection of offensive security tools including network scanning, traffic simulation, and reconnaissance automation.", github: "https://github.com/extioninfotech/extionransomecreator" },
  { title: "System Log Analyzer", tech: "Python", desc: "Tool that analyzes system logs and detects suspicious activity patterns.", github: "https://github.com/extioninfotech/exmap" },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative">
    <div className="max-w-6xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-orbitron font-bold glow-text mb-12"
      >
        <span className="text-primary">&gt;</span> Projects
      </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ rotateY: 5, rotateX: -3, scale: 1.02 }}
            style={{ transformStyle: "preserve-3d", perspective: "800px" }}
            className="cyber-btn rounded-xl p-6 flex flex-col"
          >
            <h3 className="font-orbitron text-primary text-sm font-semibold mb-2">{project.title}</h3>
            <span className="text-xs font-mono text-accent mb-3">{project.tech}</span>
            <p className="text-foreground/60 text-sm flex-1 mb-4">{project.desc}</p>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary/70 hover:text-primary text-sm font-mono transition-colors"
            >
              <Github size={14} /> View on GitHub →
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
