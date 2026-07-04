import { motion } from "framer-motion";

const variants = {
  emergency:
    "bg-emergency hover:bg-emergency-hover text-white",
  safe:
    "bg-accent hover:bg-accent-hover text-white",
  outline:
    "border border-border-subtle text-text-primary hover:bg-surface-tertiary bg-surface-secondary",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface-tertiary",
  secondary:
    "bg-accent hover:bg-accent-hover text-white",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export default function Button({
  children,
  variant = "emergency",
  size = "md",
  onClick,
  fullWidth = false,
  className = "",
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98, y: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      onClick={onClick}
      className={`
        rounded-full font-semibold cursor-pointer transition-colors duration-200 tracking-wide
        ${variants[variant]} ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
