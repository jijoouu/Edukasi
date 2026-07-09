import { motion } from "framer-motion";
import {
  FireSimple,
  Car,
  Biohazard,
  Cat,
  Warning,
  CheckCircle,
  CircleHalf,
} from "@phosphor-icons/react";

const iconMap = {
  fire: <FireSimple size={20} weight="fill" />,
  car: <Car size={20} weight="fill" />,
  snake: <Biohazard size={20} weight="fill" />,
  cat: <Cat size={20} weight="fill" />,
};

const badgeIconMap = {
  high: <CircleHalf size={16} weight="fill" className="text-white" />,
  medium: <Warning size={16} weight="fill" className="text-white" />,
  low: <CheckCircle size={16} weight="fill" className="text-white" />,
};

export default function Card({
  icon,
  badge,
  badgeColor,
  title,
  desc,
  cases,
  action,
  actionColor,
  variant = "default",
  index = 0,
}) {
  const isCompact = variant === "compact";
  const resolvedIcon = iconMap[icon] || icon;
  const resolvedBadgeIcon = badgeIconMap[badge] || badge;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className={`
        relative rounded-xl overflow-hidden transition-all duration-300
        ${isCompact
          ? "bg-surface-secondary/80 backdrop-blur-sm border border-border-default hover:border-border-subtle"
          : "bg-surface-secondary/80 backdrop-blur-sm border border-border-default hover:border-accent/20"
        }
        shadow-[0_1px_3px_-1px_rgba(0,0,0,0.3)]
      `}>
        {badge && (
          <div className={`${badgeColor} px-5 py-3.5 text-white font-semibold text-sm flex items-center gap-2.5`}>
            <span className="opacity-80">{resolvedBadgeIcon}</span>
            <span>{title}</span>
          </div>
        )}

        <div className={isCompact ? "p-4" : "p-5"}>
          {icon && !badge && (
            <div className="w-11 h-11 bg-surface-tertiary/80 rounded-xl flex items-center justify-center text-text-secondary mb-4 border border-border-default group-hover:border-accent/20 group-hover:text-accent/60 transition-all duration-300">
              {resolvedIcon}
            </div>
          )}

          {!badge && title && (
            <h4 className="font-semibold text-text-primary text-base mb-2 tracking-tight">{title}</h4>
          )}

          <p className={`text-text-secondary leading-relaxed ${isCompact ? "text-sm" : "text-sm"}`}>
            {desc}
          </p>

          {cases && (
            <p className="text-text-muted text-xs mt-3 border-l-2 border-border-subtle pl-3 leading-relaxed">
              {cases}
            </p>
          )}

          {action && (
            <div className={`mt-4 pt-3 border-t border-border-default ${actionColor} text-sm flex items-center gap-1.5`}>
              <span className="opacity-60">&rarr;</span>
              {action}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
