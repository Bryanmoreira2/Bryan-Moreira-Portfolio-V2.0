import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./About.module.css";
import avatar from "../../assets/Generated Image November 04, 2025 - 9_55AM (1).png";
import { useProjects } from "../../hook/useProjects";
import { skills } from "../Skills/Skills";

const bioItems = [
  "Formado em Gestão de TI com foco em desenvolvimento Full Stack.",
  "Experiência sólida em React.js, Node.js e TypeScript.",
  "Criação de soluções digitais escaláveis e de alta performance.",
  "Metodologias ágeis com entregas consistentes e bem documentadas.",
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { projects, loading } = useProjects();

  const projectCount = loading ? "..." : `${projects.length}+`;

  const stats = [
    { value: projectCount,              label: "PROJETOS"          },
    { value: `${skills.length}+`,       label: "TECNOLOGIAS"       },
    { value: "100%",                    label: "ENTREGAS NO PRAZO" },
  ];

  return (
    <section className={styles.section} id="about" ref={ref}>
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* ── Profile card ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.01 }}
            className={styles.profileCard}
          >
            <motion.div
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={styles.profileIcon}
            >
              
            </motion.div>
            <img
                  src={avatar}
                  alt="Bryan Moreira - Desenvolvedor Full Stack"
                  className={styles.profileImg}
                />
          </motion.div>

          {/* ── Right column ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className={styles.eyebrow}>◈ SOBRE MIM</p>

            <h2 className={styles.heading}>
              QUEM SOU EU{" "}
              <span className={styles.headingAccent}>&amp; O QUE FAÇO</span>
            </h2>

            <div className={styles.bioList}>
              {bioItems.map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: 15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={styles.bioItem}
                >
                  <span className={styles.bioArrow}>&gt;</span>
                  {text}
                </motion.p>
              ))}
            </div>

            <div className={styles.statsGrid}>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className={styles.statCard}
                >
                  <p className={styles.statValue}>{s.value}</p>
                  <p className={styles.statLabel}>{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};