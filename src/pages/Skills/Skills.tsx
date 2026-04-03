import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import styles from './Skills.module.css';
import * as si from 'simple-icons';

export const skills = [
  { icon: si.siJavascript, label: 'JavaScript' },
  { icon: si.siTypescript, label: 'TypeScript' },
  { icon: si.siReact, label: 'React' },
  { icon: si.siNodedotjs, label: 'Node.js' },
  { icon: si.siPostgresql, label: 'PostgreSQL' },
  { icon: si.siGit, label: 'Git' },
  { icon: si.siDocker, label: 'Docker' },
  { icon: si.siTailwindcss, label: 'Tailwind CSS' },
  { icon: si.siFigma, label: 'Figma' },
  { icon: si.siMongodb, label: 'MongoDB' },
];

const MOBILE_LIMIT = 6;

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [showAll, setShowAll] = useState(false);

  return (
    <section className={styles.section} id="skills" ref={ref}>
      <div className={styles.container}>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className={styles.eyebrow}
        >
          COMPETÊNCIAS TÉCNICAS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className={styles.heading}
        >
          TECNOLOGIAS & FERRAMENTAS
        </motion.h2>

        {/* ── Desktop: carrossel infinito ── */}
        <div className={styles.carouselWrapper}>
          <div className={styles.carouselTrack}>
            {[0, 1].map((copy) => (
              <div key={copy} className={styles.carouselInner}>
                {skills.map((skill, i) => (
                  <div key={`${copy}-${i}`} className={styles.card}>
                    <span className={styles.cardIcon}>
                      <svg
                        role="img"
                        viewBox="0 0 24 24"
                        width={50}
                        height={50}
                        fill={`#${skill.icon.hex}`}
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d={skill.icon.path} />
                      </svg>
                    </span>
                    <span className={styles.cardLabel}>{skill.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile: grid normal ── */}
        <div className={styles.mobileGrid}>
          {skills.map((skill, i) => (
            <div
              key={skill.label}
              className={styles.card}
              data-hidden={!showAll && i >= MOBILE_LIMIT ? 'true' : 'false'}
            >
              <span className={styles.cardIcon}>
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  width={45}
                  height={45}
                  fill={`#${skill.icon.hex}`}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d={skill.icon.path} />
                </svg>
              </span>
              <span className={styles.cardLabel}>{skill.label}</span>
            </div>
          ))}
        </div>

        {/* Botão ver mais — só mobile */}
        {skills.length > MOBILE_LIMIT && (
          <button
            className={styles.verMais}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'VER MENOS' : `VER MAIS (${skills.length - MOBILE_LIMIT})`}
          </button>
        )}

      </div>
    </section>
  );
}