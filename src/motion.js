const premiumEase = [0.22, 1, 0.36, 1];

export const revealStagger = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.06,
      staggerChildren: 0.11,
    },
  },
};

export const revealItem = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      ease: premiumEase,
    },
  },
};

export const revealViewport = {
  once: true,
  amount: 0.16,
  margin: "0px 0px -40px 0px",
};

export const premiumEaseCurve = premiumEase;
