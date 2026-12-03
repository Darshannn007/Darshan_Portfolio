import { motion } from "framer-motion";
import { revealItem } from "../motion";

const Stats = ({ stats }) => {
  return (
    <motion.div className="sketch-stats" variants={revealItem}>
      {stats.map((stat, idx) => (
        <div key={stat.label || idx} className="sketch-stat">
          <span className="sketch-stat__val">{stat.value}</span>
          <span className="sketch-stat__lbl">{stat.label}</span>
        </div>
      ))}
    </motion.div>
  );
};

export default Stats;
