import { motion } from "framer-motion";
import { ChatText, BookOpen } from "@phosphor-icons/react";

export default function DialogBox({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
      className="max-w-2xl mx-auto"
    >
      {/* Character name tag */}
      <div className="flex items-center gap-2 mb-1.5 ml-2">
        <div className="w-7 h-7 bg-accent/20 rounded-full flex items-center justify-center text-accent">
          <BookOpen size={14} weight="bold" />
        </div>
        <div className="bg-surface-tertiary text-text-secondary text-xs font-medium px-3 py-1 rounded-full border border-border-default">
          NARATOR
        </div>
      </div>

      {/* Dialog box */}
      <div className="bg-surface-secondary/90 backdrop-blur-sm rounded-xl px-5 py-4 border border-border-default relative overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

        <div className="flex items-start gap-3">
          <span className="text-accent mt-0.5 shrink-0">
            <ChatText size={20} weight="fill" />
          </span>
          <p className="text-text-primary text-sm md:text-base leading-relaxed">
            {text}
          </p>
        </div>

        {/* Subtle prompt */}
        <p className="text-text-muted text-xs mt-3 ml-8">
          Tekan tombol di bawah untuk merespon
        </p>
      </div>
    </motion.div>
  );
}
