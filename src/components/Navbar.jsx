import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = ({ links, cta }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`sketch-nav ${scrolled ? "sketch-nav--scrolled" : ""}`}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="sketch-nav__container">
        {/* Brand / Logo in Instrument Serif */}
        <a href="#home" className="sketch-nav__brand">
          <span className="sketch-nav__name">Darshan Desale</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="sketch-nav__links">
          {links.map((link) => (
            <a key={link.href} className="sketch-nav__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Contact link */}
        <div className="sketch-nav__actions">
          <motion.a
            className="sketch-nav__cta"
            href={cta.href}
            whileHover={{ y: -2, scale: 1.025 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{cta.label}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </motion.a>

          {/* Mobile hamburger toggle */}
          <motion.button
            className="sketch-nav__toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            whileTap={{ scale: 0.94 }}
          >
            <span className={`sketch-nav__burger ${mobileMenuOpen ? "open" : ""}`} />
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            className="sketch-nav__mobile-drawer"
            initial={{ opacity: 0, y: -10, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map((link, index) => (
              <motion.a
                key={link.href}
                className="sketch-nav__mobile-link"
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: 0.04 + index * 0.045 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              className="sketch-nav__mobile-cta"
              href={cta.href}
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: 0.18 }}
            >
              {cta.label} &rarr;
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
