import { motion } from "framer-motion";
import { revealItem, revealStagger, revealViewport } from "../motion";

const Skills = ({ content, skills }) => {
  const categories = [
    { type: "Frontend", label: "Frontend & Interface Systems", tag: "UI / UX" },
    { type: "Backend", label: "Backend, APIs & Business Logic", tag: "Backend" },
    { type: "Databases", label: "Relational Schemas & Queries", tag: "DB" },
    { type: "Core CS", label: "Computer Science Fundamentals", tag: "Core CS Fundamental" },
    { type: "Tools", label: "Tooling, Versioning & DevOps", tag: "Tools" },
  ];

  const grouped = categories.map((cat) => ({
    ...cat,
    items: skills.filter((s) => s.type === cat.type),
  }));

  return (
    <section id="skills" className="sketch-section sketch-skills">
      <div className="sketch-container">
        {/* Section Heading */}
        <motion.div
          className="sketch-heading"
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          <h2 className="sketch-heading__title">{content.title || "Skills & Technologies"}</h2>
          <p className="sketch-heading__subtitle">{content.subtitle}</p>
        </motion.div>

        {/* Index Table / Catalog Grid */}
        <motion.div
          className="sketch-skills__grid"
          variants={revealStagger}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {grouped.map((group, idx) => (
            <motion.div
              key={group.type}
              className="sketch-skill-card"
              variants={revealItem}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="sketch-skill-card__header">
                <span className="sketch-skill-card__index">No. 0{idx + 1}</span>
                <span className="sketch-skill-card__badge">{group.tag}</span>
              </div>
              <h3 className="sketch-skill-card__title">{group.label}</h3>
              <div className="sketch-skill-card__chips">
                {group.items.map((skill) => (
                  <span key={skill.name} className="sketch-tag">
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
