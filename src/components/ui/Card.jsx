import { motion } from "framer-motion";
import {
  FireSimple,
  Car,
  Biohazard,
  Cat,
  Phone,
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
      whileHover={{ y: -4 }}
      className={`
        rounded-xl overflow-hidden transition-all duration-300
        ${isCompact
          ? "bg-surface-secondary border border-border-default hover:border-border-subtle"
          : "bg-surface-secondary border border-border-default hover:border-accent/30"
        }
      `}
    >
      {badge && (
        <div className={`${badgeColor} px-5 py-3 text-white font-semibold text-sm flex items-center gap-2`}>
          <span>{resolvedBadgeIcon}</span>
          <span>{title}</span>
        </div>
      )}

      <div className={isCompact ? "p-4" : "p-5"}>
        {icon && !badge && (
          <div className="w-12 h-12 bg-surface-tertiary rounded-xl flex items-center justify-center text-text-secondary mb-4 border border-border-default">
            {resolvedIcon}
          </div>
        )}

        {!badge && title && (
          <h4 className="font-semibold text-text-primary text-base mb-2">{title}</h4>
        )}

        <p className={`text-text-secondary leading-relaxed ${isCompact ? "text-sm" : "text-sm"}`}>
          {desc}
        </p>

        {cases && (
          <p className="text-text-muted text-xs mt-3 border-l-2 border-border-subtle pl-3">
            {cases}
          </p>
        )}

        {action && (
          <div className={`mt-4 pt-3 border-t border-border-default ${actionColor} text-sm`}>
            {action}
          </div>
        )}
      </div>
    </motion.div>
  );
}
