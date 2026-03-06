import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-orbitron font-bold glow-text mb-12"
        >
          <span className="text-primary">&gt;</span> Contact
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >

            {/* Email */}
            <a
              href="mailto:nvsharyan@gmail.com"
              className="cyber-btn rounded-lg p-4 flex items-center gap-3 group w-full"
            >
              <Mail size={18} className="text-primary" />
              <span className="font-mono text-sm text-foreground/80">
                Gmail.com
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/invaded-author/"
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn rounded-lg p-4 flex items-center gap-3 group w-full"
            >
              <Linkedin size={18} className="text-primary" />
              <span className="font-mono text-sm text-foreground/80">
                LinkedIn
              </span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/invaded-author"
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn rounded-lg p-4 flex items-center gap-3 group w-full"
            >
              <Github size={18} className="text-primary" />
              <span className="font-mono text-sm text-foreground/80">
                GitHub
              </span>
            </a>

          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="cyber-btn rounded-xl p-6 font-mono">
              <div className="text-muted-foreground text-xs mb-4">
                root@aryan:~$ send_message
              </div>

              <div className="space-y-4">

                <input
                  placeholder="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border px-2 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                />

                <input
                  placeholder="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border px-2 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                />

                <textarea
                  placeholder="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border px-2 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cyber-btn px-6 py-2 rounded-lg text-primary text-sm w-full"
                >
                  Send →
                </motion.button>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;