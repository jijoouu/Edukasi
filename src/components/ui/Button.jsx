import { motion } from "framer-motion";

const variants = {
  emergency:
    "bg-emergency hover:bg-emergency-hover text-white shadow-[0_4px_20px_-4px_rgba(239,68,68,0.25)] hover:shadow-[0_8px_30px_-4px_rgba(239,68,68,0.35)]",
  safe:
    "bg-accent hover:bg-accent-hover text-white shadow-[0_4px_20px_-4px_rgba(16,185,129,0.25)] hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.35)]",
  outline:
    "border border-border-subtle text-text-primary hover:bg-surface-tertiary bg-surface-secondary/80 backdrop-blur-sm hover:border-border-glass",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface-tertiary/50",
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
        rounded-full font-semibold cursor-pointer transition-all duration-200 tracking-wide
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary
        ${variants[variant]} ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
