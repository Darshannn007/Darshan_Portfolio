import { motion } from "framer-motion";
import { revealItem, revealStagger, revealViewport } from "../motion";

const Experience = ({ content, timeline }) => {
  return (
    <section id="experience" className="sketch-section sketch-timeline">
      <div className="sketch-container">
        {/* Section Heading */}
        <motion.div className="sketch-heading" variants={revealItem} initial="hidden" whileInView="visible" viewport={revealViewport}>
          <h2 className="sketch-heading__title">{content.title || "Certification Highlights"}</h2>
          {content.subtitle && <p className="sketch-heading__subtitle">{content.subtitle}</p>}
        </motion.div>

        {/* Ledger Timeline List */}
        <motion.div className="sketch-ledger" variants={revealStagger} initial="hidden" whileInView="visible" viewport={revealViewport}>
          {timeline.map((item, index) => (
            <motion.div key={`${item.role}-${item.company}`} className="sketch-ledger__row" variants={revealItem} whileHover={{ x: 3 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div className="sketch-ledger__date-col">
                <span className="sketch-ledger__badge">Record 0{index + 1}</span>
                <span className="sketch-ledger__date">{item.year}</span>
              </div>

              <div className="sketch-ledger__content-col">
                <h3 className="sketch-ledger__role">{item.role}</h3>
                <h4 className="sketch-ledger__company">&mdash; {item.company}</h4>
                <p className="sketch-ledger__details">{item.details}</p>

                {item.link && (
                  <a
                    className="sketch-ledger__link"
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{item.linkLabel || "Examine Verified Credential (PDF)"}</span>
                    <span className="sketch-ledger__link-arr">&rarr;</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
