import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Linkedin } from 'lucide-react';
import avatar from '../../assets/Generated Image November 03, 2025 - 6_51AM.png';
import styles from './Hero.module.css';

export function Hero() {
	return (
		<section className={styles.section} id="hero">
			{/* Scan line */}
			<div className={styles.scanOverlay}>
				<div className={styles.scanLine} />
			</div>

			<div className={styles.container}>
				<div className={styles.grid}>
					{/* ── Left column ── */}
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.2 }}>
						<motion.div
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.4 }}
							className={styles.badge}>
							SISTEMA OPERACIONAL ATIVO
						</motion.div>

						<h1 className={styles.heading}>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 0.5 }}
								className={styles.nameWhite}>
								BRYAN
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 0.7 }}
								className={styles.nameOrange}>
								MOREIRA
							</motion.span>
						</h1>

						<div className={styles.subtitleRow}>
							<motion.div
								initial={{ width: 0 }}
								animate={{ width: 32 }}
								transition={{ delay: 0.9, duration: 0.4 }}
								className={styles.subtitleLine}
							/>
							<motion.p
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 1 }}
								className={styles.subtitle}>
								DESENVOLVEDOR FULL STACK
							</motion.p>
						</div>

						<motion.p
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 1.1 }}
							className={styles.bio}>
							Desenvolvimento de aplicações web modernas e escaláveis. Especializado em
							React, Node.js, TypeScript e arquiteturas de alta performance.
						</motion.p>

						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 1.3 }}
							className={styles.actions}>
							<motion.a
								href="/CV- Bryan Moreira  Antônio - Desenvolvedor Fullstack.pdf"
								download="Bryan_Moreira_Curriculo.pdf"
								whileHover={{ scale: 1.03 }}
								whileTap={{ scale: 0.97 }}
								className={styles.ctaButton}>
								BAIXAR CURRÍCULO
								<ArrowRight size={14} />
							</motion.a>
							<motion.a
								href="https://www.linkedin.com/in/bryanmoreiradev/"
								target="_blank"
								rel="noopener noreferrer"
								whileHover={{ scale: 1.05, y: -2 }}
								whileTap={{ scale: 0.97 }}
								className={styles.linkedinBtn}
							>
								<Linkedin size={14} />
								LINKEDIN
							</motion.a>
						</motion.div>
					</motion.div>

					{/* ── Right column — avatar ── */}
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.7, delay: 0.4 }}
						className={styles.avatarWrapper}>
						<motion.div
							className={styles.avatarInner}
							whileHover={{ scale: 1.02 }}
							transition={{ type: 'spring', stiffness: 300 }}>
							<div className={styles.avatarFrame}>
								<img
									src={avatar}
									alt="Bryan Moreira - Desenvolvedor Full Stack"
									className={styles.avatarImg}
								/>
							</div>

							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 1.2 }}
								className={styles.avatarId}>
								ID: BRYAN.DEV
							</motion.div>

							{/* Corner decorations */}
							<div className={styles.cornerTL} />
							<div className={styles.cornerTR} />
							<div className={styles.cornerBL} />
							<div className={styles.cornerBR} />
						</motion.div>
					</motion.div>
				</div>

				{/* Scroll indicator */}
				<motion.div
					className={styles.scrollIndicator}
					animate={{ y: [0, 8, 0] }}
					transition={{ duration: 2, repeat: Infinity }}>
					<ChevronDown size={20} />
				</motion.div>
			</div>

			{/* Status bar */}
			<div className={styles.statusBar}>
				<div className={styles.statusTrack}>
					{/* Duplicar o conteúdo garante o loop sem gap */}
					{[0, 5].map((i) => (
						<div key={i} className={styles.statusInner}>
							<span>&gt; FRONT-END: ATIVO</span>
							<span>&gt; BACK-END: SINCRONIZADO</span>
							<span>&gt; STATUS: DISPONÍVEL</span>
							<span>&gt; NODE.JS: ONLINE</span>
							<span>&gt; TYPESCRIPT: COMPILADO</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
