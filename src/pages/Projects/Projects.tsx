import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Share2 } from 'lucide-react';
import styles from './Projects.module.css';
import { useProjects } from "../../hook/useProjects";
import { urlFor } from "../../services/sanityImage"

export function Projects(){
    
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { projects, loading, error } = useProjects();
  return (
    <section className={styles.section} id="projects" ref={ref}>
      <div className={styles.container}>

        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>PORTFÓLIO</p>
            <h2 className={styles.heading}>PROJETOS REALIZADOS</h2>
          </div>
          <a href="#" className={styles.verTodos}>VER TODOS &gt;</a>
        </div>

        {loading && (
          <p className={styles.eyebrow} style={{ textAlign: 'center' }}>
            CARREGANDO...
          </p>
        )}

        {error && (
          <p style={{ color: 'red', textAlign: 'center' }}>
            Erro ao carregar projetos.
          </p>
        )}

        {!loading && !error && (
          <>
            <div className={styles.grid}>
              {projects.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ y: -4 }}
                  className={styles.card}
                >
                  <div className={styles.thumbnail}>
                    {p.image ? (
                      <img
                        src={urlFor(p.image).width(600).url()}
                        alt={p.title}
                        className={styles.thumbnailImg}
                      />
                    ) : (
                      <div className={styles.thumbnailOverlay} />
                    )}
                    <span className={styles.typeBadge}>{p.type}</span>
                  </div>

                  <div className={styles.body}>
                    <div className={styles.tags}>
                      {p.tags?.map((t) => (
                        <span key={t} className={styles.tag}>{t}</span>
                      ))}
                    </div>

                    <h3 className={styles.title}>{p.title}</h3>
                    <p className={styles.desc}>{p.desc}</p>

                    <div className={styles.footer}>
                      {p.link && (
                        <motion.a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ x: 4 }}
                          className={styles.projectLink}
                        >
                          Acessar Projeto &gt;
                        </motion.a>
                      )}
                      <div className={styles.icons}>
                        {p.github && (
                          <motion.a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2 }}
                            className={styles.iconBtn}
                          >
                            <Github size={14} />
                          </motion.a>
                        )}
                        {p.link && (
                          <motion.a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2 }}
                            className={styles.iconBtn}
                          >
                            <Share2 size={14} />
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ textAlign: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={styles.verTodosBtn}
              >
                VER TODOS OS PROJETOS
              </motion.button>
            </div>
          </>
        )}

      </div>
    </section>
  );
};
