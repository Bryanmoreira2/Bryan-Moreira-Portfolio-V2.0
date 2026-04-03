import { motion } from "framer-motion";
import { Terminal, Github, Linkedin, Twitter } from "lucide-react";
import { siWhatsapp } from "simple-icons";
import styles from "./Footer.module.css";

const socialLinks = [
  {
    icon: "github",
    href: "https://github.com/Bryanmoreira2",
    label: "GitHub",
    lucide: Github,
  },
  {
    icon: "whatsapp",
    href: "https://wa.me/5519991358506",
    label: "WhatsApp",
    lucide: null,
  },
  {
    icon: "linkedin",
    href: "https://linkedin.com/in/bryanmoreira",
    label: "LinkedIn",
    lucide: Linkedin,
  },
  {
    icon: "twitter",
    href: "https://twitter.com/bryanmoreira",
    label: "Twitter / X",
    lucide: Twitter,
  },
];

const navLinks = [
  { label: "Sobre Mim",   href: "#about"    },
  { label: "Habilidades", href: "#skills"   },
  { label: "Projetos",    href: "#projects" },
  { label: "Contato",     href: "#contact"  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* ── Brand ── */}
          <div>
            <div className={styles.brand}>
              <Terminal size={16} />
              <span className={styles.brandName}>BRYAN MOREIRA</span>
            </div>
            <p className={styles.brandBio}>
              Desenvolvedor Full Stack focado em criar soluções digitais
              modernas, performáticas e escaláveis. Sempre aberto a novos desafios.
            </p>

            <div className={styles.socials}>
              {socialLinks.map(({ icon, href, label, lucide: LucideIcon }) => (
                <motion.a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className={styles.socialBtn}
                >
                  {icon === "whatsapp" ? (
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      width={14}
                      height={14}
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d={siWhatsapp.path} />
                    </svg>
                  ) : LucideIcon ? (
                    <LucideIcon size={14} />
                  ) : null}
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Navegação ── */}
          <div>
            <p className={styles.colTitle}>NAVEGAÇÃO</p>
            <nav className={styles.navList}>
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 4 }}
                  className={styles.navLink}
                >
                  &gt; {link.label}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* ── Informações ── */}
          <div>
            <p className={styles.colTitle}>INFORMAÇÕES</p>
            <div className={styles.infoList}>
              <p>Stack: React + Node.js + TypeScript</p>
              <p>Disponibilidade: Freelance &amp; CLT</p>
              <p>Localização: São Paulo, BR</p>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className={styles.bottom}>
          <p>© 2024 Bryan Moreira — Todos os direitos reservados</p>
          <p>Feito com React + TypeScript + ❤️</p>
        </div>
      </div>
    </footer>
  );
};
