import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ isOpen, onClose, children, tintColor }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            background: tintColor
              ? `radial-gradient(ellipse at center, ${tintColor}15 0%, ${tintColor}08 40%, rgba(0,0,0,0.75) 100%)`
              : "rgba(0, 0, 0, 0.75)",
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative rounded-2xl border max-w-2xl w-full max-h-[85dvh] overflow-y-auto shadow-2xl"
            style={tintColor ? {
              borderColor: `${tintColor}30`,
              boxShadow: `0 25px 60px -12px ${tintColor}30, inset 0 1px 0 ${tintColor}20`,
            } : {
              borderColor: 'rgba(255,255,255,0.1)',
            }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
