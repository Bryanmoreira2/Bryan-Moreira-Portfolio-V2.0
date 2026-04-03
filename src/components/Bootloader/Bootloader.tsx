import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./BootLoader.module.css";

const bootLines = [
  "[SYS] Initializing neural interface...",
  "[SYS] Loading core modules... OK",
  "[NET] Establishing secure connection...",
  "[GPU] Rendering pipeline active...",
  "[AUTH] Identity verified: BRYAN_MOREIRA",
  "[SYS] Portfolio system online.",
];

export function BootLoader ({ onComplete }: { onComplete: () => void }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (currentLine < bootLines.length) {
      const timer = setTimeout(() => setCurrentLine((p) => p + 1), 350);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setDone(true), 500);
      return () => clearTimeout(timer);
    }
  }, [currentLine]);

  useEffect(() => {
    if (done) {
      const timer = setTimeout(onComplete, 400);
      return () => clearTimeout(timer);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className={styles.overlay}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.inner}>
            <p className={styles.title}>
              BRYANPHOTS_TECH // SYSTEM_BOOT
            </p>

            <div className={styles.lines}>
              {bootLines.slice(0, currentLine).map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    line.includes("online")
                      ? styles.lineOnline
                      : styles.lineDefault
                  }
                >
                  {line}
                </motion.p>
              ))}

              {currentLine < bootLines.length && (
                <span className={styles.cursor} />
              )}
            </div>

            {currentLine >= bootLines.length && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                className={styles.progressBar}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
