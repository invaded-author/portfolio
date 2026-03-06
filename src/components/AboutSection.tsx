import { motion } from "framer-motion";

const AboutSection = () => (
  <section id="about" className="py-24 relative">
    <div className="max-w-4xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-orbitron font-bold glow-text mb-8">
          <span className="text-primary">&gt;</span> About Me
        </h2>
        <div className="cyber-btn rounded-xl p-8">
          <p className="text-foreground/80 leading-relaxed text-lg font-inter">
            I am a cybersecurity enthusiast focused on offensive security, automation, and threat analysis.
            My work combines Python development, network security, and real-world cyber investigation experience.
            I build tools, automation systems, and security research projects to explore modern cyber threats and defenses.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
