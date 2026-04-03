import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";
import styles from "./ContactSection.module.css";

const contacts = [
  {
    icon: Phone,
    label: "+55 (19) 99135-8506",
    tag: "WHATSAPP",
    href: "https://wa.me/5519991358506",
  },
  {
    icon: Mail,
    label: "suporte@bryanmoreira.blog",
    tag: "E-MAIL",
    href: "mailto:suporte@bryanmoreira.blog",
  },
  {
    icon: MapPin,
    label: "Conchal / SP",
    tag: "LOCALIZAÇÃO",
    href: null,
  },
];

// CONFIG
const EMAILJS_SERVICE_ID = "service_kgvi1vm";
const EMAILJS_TEMPLATE_ID = "template_h87n6bo";
const EMAILJS_PUBLIC_KEY = "9vpwRBHKLoKWqODFi";

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const { name, email, project, message } = formData;

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: name,
          email: email,
          subject: project,
          message: message,
          to_email: "suporte@bryanmoreira.blog",
        },
        EMAILJS_PUBLIC_KEY
      );

      console.log("EMAIL ENVIADO:", response);

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        project: "",
        message: "",
      });
    } catch (error) {
      console.error("ERRO AO ENVIAR:", error);
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className={styles.section} id="contact" ref={ref}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className={styles.badge}
        >
          CONTATO
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className={styles.heading}
        >
          ENTRE EM CONTATO
        </motion.h2>

        <div className={styles.grid}>
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
          >
            <p className={styles.bio}>
              Estou disponível para novos projetos e oportunidades.
              Preencha o formulário ao lado ou entre em contato pelos canais.
            </p>

            <div className={styles.contactList}>
              {contacts.map(({ icon: Icon, label, tag, href }) => (
                <motion.div key={tag} className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className={styles.contactTag}>{tag}</p>
                    {href ? (
                      <a href={href} target="_blank" className={styles.contactLink}>
                        {label}
                      </a>
                    ) : (
                      <p className={styles.contactLabel}>{label}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formRow}>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Seu nome"
                className={styles.input}
                required
              />

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={styles.input}
                required
              />
            </div>

            <input
              name="project"
              value={formData.project}
              onChange={handleChange}
              placeholder="Nome do projeto"
              className={styles.input}
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Descreva seu projeto..."
              className={styles.textarea}
              required
            />

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={status === "sending"}
            >
              {status === "sending" && "ENVIANDO..."}
              {status === "success" && "✓ ENVIADO!"}
              {status === "error" && "ERRO — TENTE NOVAMENTE"}
              {status === "idle" && "ENVIAR MENSAGEM"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}