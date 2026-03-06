import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const commands = [
  "$ scanning network...",
  "$ analyzing threats...",
  "$ initializing security protocols...",
  "$ access granted_",
];

const TerminalText = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    if (currentLine >= commands.length) {
      const timeout = setTimeout(() => {
        setLines([]);
        setCurrentLine(0);
        setCurrentChar(0);
      }, 3000);
      return () => clearTimeout(timeout);
    }

    if (currentChar < commands[currentLine].length) {
      const timeout = setTimeout(() => setCurrentChar(c => c + 1), 40);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setLines(prev => [...prev, commands[currentLine]]);
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="font-mono text-sm text-primary/70 space-y-1 mt-6"
    >
      {lines.map((line, i) => (
        <div key={i} className="opacity-50">{line}</div>
      ))}
      {currentLine < commands.length && (
        <div>
          {commands[currentLine].substring(0, currentChar)}
          <span className="terminal-cursor text-primary">▌</span>
        </div>
      )}
    </motion.div>
  );
};

export default TerminalText;
