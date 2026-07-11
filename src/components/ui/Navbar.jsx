import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, FireTruck, X } from "@phosphor-icons/react";

export default function Navbar() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-surface-secondary/70 backdrop-blur-xl border-b border-border-glass shadow-lg">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-5 md:px-8 py-3">
        <span className="text-lg md:text-xl font-bold text-text-primary tracking-tight drop-shadow-sm">
          EduSiaga
        </span>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsContactOpen(!isContactOpen)}
            className="inline-flex items-center gap-2 bg-emergency/10 hover:bg-emergency/20 text-emergency text-sm font-semibold px-4 py-2 rounded-full border border-emergency/20 transition-colors duration-200 cursor-pointer"
          >
            <Phone size={16} weight="fill" />
            <span className="hidden sm:inline">Kontak Darurat</span>
          </motion.button>

          <AnimatePresence>
            {isContactOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-10"
                  onClick={() => setIsContactOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="absolute right-0 top-full mt-2 w-72 z-20"
                >
                  <div className="bg-surface-secondary/95 backdrop-blur-xl border border-border-glass rounded-xl p-3 shadow-2xl">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-xs font-semibold text-text-muted tracking-wide uppercase">Petugas Pemadam Kebakaran</span>
                      <button
                        onClick={() => setIsContactOpen(false)}
                        className="text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                      >
                        <X size={14} weight="bold" />
                      </button>
                    </div>

                    <a
                      href="tel:112"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emergency/10 flex items-center justify-center text-emergency group-hover:bg-emergency/20 transition-colors">
                        <FireTruck size={18} weight="fill" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">Call Center 112</p>
                        <p className="text-xs text-text-muted">Darurat kebakaran 24 jam</p>
                      </div>
                    </a>

                    <a
                      href="https://jaki.jakarta.go.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center text-warning group-hover:bg-warning/20 transition-colors">
                        <Phone size={18} weight="fill" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">Lapor via JAKI</p>
                        <p className="text-xs text-text-muted">Aplikasi Jakarta Kini</p>
                      </div>
                    </a>

                    <a
                      href="tel:082184823331"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                        <FireTruck size={18} weight="fill" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">Pemadam Jakarta Barat</p>
                        <p className="text-xs text-text-muted">0821-8482-3331</p>
                      </div>
                    </a>

                    <div className="mt-2 pt-2 border-t border-border-default px-1">
                      <p className="text-[10px] text-text-muted leading-relaxed">
                        Bebas pulsa · Siaga 24 jam non-stop
                      </p>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
