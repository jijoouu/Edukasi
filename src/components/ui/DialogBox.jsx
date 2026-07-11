import { motion } from "framer-motion";
import { ChatText, BookOpen } from "@phosphor-icons/react";

export default function DialogBox({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6, type: "spring", stiffness: 80, damping: 18 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-2 mb-2 ml-2">
        <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center text-accent border border-accent/20">
          <BookOpen size={14} weight="bold" />
        </div>
        <div className="bg-surface-tertiary/80 text-text-secondary text-[11px] font-medium px-3 py-1 rounded-full border border-border-default tracking-wide">
          NARATOR
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-black/[0.04] to-transparent pointer-events-none" />
        <div className="relative bg-surface-secondary/70 backdrop-blur-xl rounded-2xl px-5 py-5 border border-border-glass overflow-hidden shadow-[0_8px_32px_-8px_rgba(0,0,0,0.4)]">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
          <div className="absolute inset-0 rounded-2xl border border-black/[0.04] pointer-events-none" />

          <div className="flex items-start gap-3">
            <span className="text-accent mt-0.5 shrink-0 opacity-80">
              <ChatText size={20} weight="fill" />
            </span>
            <p className="text-text-primary text-[15px] md:text-base leading-relaxed tracking-wide">
              {text}
            </p>
          </div>

          <p className="text-text-muted text-[11px] mt-3 ml-9 font-mono tracking-wide">
            &gt; Tekan tombol di bawah untuk merespon
          </p>
        </div>
      </div>
    </motion.div>
  );
}
