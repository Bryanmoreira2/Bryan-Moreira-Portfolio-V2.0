import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Terminal, X } from 'lucide-react';
import { useState } from 'react';
import styles from './Navbar.module.css';

const links = [
	{ label: 'HOME', href: '#hero' },
	{ label: 'BIO_DATA', href: '#about' },
	{ label: 'SKILL_TREE', href: '#skills' },
	{ label: 'ARCHIVES', href: '#projects' },
];

export function Navbar() {
	const [open, setOpen] = useState(false);

	return (
		<nav className={styles.nav}>
			<div className={styles.container}>
				{/* Logo */}
				<a href="#hero" className={styles.logo}>
					<Terminal size={16} className={styles.logoIcon} />
					<span className={styles.logoText}>BRYAN.SYS</span>
				</a>

				{/* Desktop links */}
				<div className={styles.desktopLinks}>
					{links.map((l) => (
						<a key={l.label} href={l.href} className={styles.navLink}>
							{/*  */}
							{l.label}
						</a>
					))}
					<a href="#contact" className={styles.ctaLink}>
						ESTABLISH_LINK
					</a>
				</div>

				{/* Mobile toggle */}
				<button onClick={() => setOpen(!open)} className={styles.menuButton}>
					{open ? <X size={18} /> : <Menu size={18} />}
				</button>
			</div>

			{/* Mobile menu */}
			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						className={styles.mobileMenu}>
						<div className={styles.mobileLinks}>
							{links.map((l) => (
								<a
									key={l.label}
									href={l.href}
									onClick={() => setOpen(false)}
									className={styles.mobileNavLink}>
									{/*  */}
									{l.label}
								</a>
							))}
							<a
								href="#contact"
								onClick={() => setOpen(false)}
								className={styles.mobileCtaLink}>
								ESTABLISH_LINK
							</a>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</nav>
	);
}
