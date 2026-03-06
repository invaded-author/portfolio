import { motion } from "framer-motion";
import { Github } from "lucide-react";

const repos = [
  {
    name: "Advanced Project Structure Generator",
    link: "https://github.com/invaded-author/Advance-project-structure-generator-",
  },
  {
    name: "DealQuick",
    link: "https://github.com/invaded-author/DealQuick",
  },
  {
    name: "Ransomware Creator",
    link: "https://github.com/extioninfotech/extionransomecreator",
  },
  {
    name: "Universal Translator Tool",
    link: "https://github.com/invaded-author/personal-projects",
  }
];

const GitHubGraph = () => {
  const weeks = 20;
  const days = 7;

  return (
    <div className="flex gap-1 overflow-x-auto pb-2">
      {Array.from({ length: weeks }).map((_, w) => (
        <div key={w} className="flex flex-col gap-1">
          {Array.from({ length: days }).map((_, d) => {
            const level = Math.random();
            const opacity =
              level > 0.7 ? 0.9 : level > 0.4 ? 0.5 : level > 0.2 ? 0.25 : 0.08;

            return (
              <div
                key={d}
                className="w-3 h-3 rounded-sm bg-primary"
                style={{ opacity }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

const GitHubSection = () => {
  return (
    <section id="github" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-orbitron font-bold glow-text mb-12"
        >
          <span className="text-primary">&gt;</span> GitHub Activity
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="cyber-btn rounded-xl p-6 mb-8"
        >
          <GitHubGraph />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="cyber-btn rounded-lg p-4 flex items-center gap-3 group"
            >
              <Github
                size={18}
                className="text-primary/60 group-hover:text-primary transition-colors"
              />

              <span className="font-mono text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                {repo.name}
              </span>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GitHubSection;