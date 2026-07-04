import { motion } from "framer-motion";
import { HandPalm, Trophy, Warning, Question, BookOpen, ArrowLeft, ArrowClockwise, Sparkle, FireSimple, Car, Biohazard } from "@phosphor-icons/react";
import Button from "../ui/Button";
import { emergencyCards } from "../../data/cardsData";

function FeedbackCard({ icon, title, desc, index }) {
  const Icon = ({ fire: FireSimple, car: Car, snake: Biohazard })[icon] || FireSimple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.25 + index * 0.06, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
    >
      <div className="p-px rounded-lg bg-gradient-to-b from-white/20 to-transparent h-full">
        <div className="rounded-[calc(0.5rem-1px)] p-2.5 h-full backdrop-blur-xl bg-white/[0.06] border border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 bg-white/15 text-white">
              <Icon size={13} weight="fill" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-semibold text-white/90">{title}</h4>
              <p className="text-[10px] text-white/60 leading-tight mt-0.5">{desc}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedbackPopup({ popupData, onLearn, onAction }) {
  const { isSuccess, headline, body, subHeadline } = popupData;

  const theme = isSuccess
    ? {
        gradient: "linear-gradient(160deg, #1c0a0a 0%, #3b0d0d 15%, #7f1d1d 35%, #b91c1c 55%, #dc2626 75%, #f97316 100%)",
        badge: "Keputusan Tepat",
      }
    : {
        gradient: "linear-gradient(160deg, #0c1222 0%, #172554 20%, #1e3a5f 40%, #b45309 60%, #d97706 80%, #f59e0b 100%)",
        badge: "Evaluasi",
      };

  return (
    <div
      className="relative p-4 md:p-6 md:pt-8 overflow-hidden"
      style={{ background: theme.gradient }}
    >
      <div className="absolute inset-0 bg-white/[0.02] blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      <div className="relative z-10 space-y-3 md:space-y-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-start gap-3 md:gap-4"
        >
          <div className="relative shrink-0">
            <div className="absolute inset-0 w-10 h-10 md:w-12 md:h-12 rounded-xl blur-lg bg-white/30" />
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/20">
              {isSuccess ? (
                <Trophy size={20} weight="fill" className="text-white" />
              ) : (
                <HandPalm size={20} weight="fill" className="text-white" />
              )}
            </div>
            <motion.div
              animate={isSuccess
                ? { rotate: 360, scale: [1, 1.15, 1] }
                : { opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }
              }
              transition={{ repeat: Infinity, duration: isSuccess ? 3 : 2, ease: "easeInOut" }}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white/90 flex items-center justify-center shadow-lg"
            >
              {isSuccess ? (
                <Sparkle size={9} weight="fill" className="text-orange-600" />
              ) : (
                <Warning size={9} weight="fill" className="text-amber-600" />
              )}
            </motion.div>
          </div>

          <div className="min-w-0 pt-0.5">
            <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded mb-1 tracking-[0.15em] uppercase bg-white/15 text-white/90 backdrop-blur-sm">
              {theme.badge}
            </span>
            <h2 className="text-sm md:text-base font-bold text-white leading-snug text-balance drop-shadow-sm">
              {headline}
            </h2>
          </div>
        </motion.div>

        {/* Body */}
        <motion.div
          initial={{ opacity: 0, x: -8, filter: "blur(2px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.08, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="relative rounded-lg p-3 md:p-4 backdrop-blur-sm bg-white/[0.05] border border-white/10"
        >
          <div className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-white/30" />
          <div className="pl-3 text-xs md:text-sm text-white/80 leading-relaxed space-y-2">
            {body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.14, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-start gap-2"
        >
          <div className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 bg-white/15 text-white backdrop-blur-sm">
            <Question size={10} weight="bold" />
          </div>
          <p className="text-xs md:text-sm font-semibold text-white/90 leading-snug drop-shadow-sm">
            {subHeadline}
          </p>
        </motion.div>

        {/* Cards — always horizontal, no stacking */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-3 gap-2"
        >
          {emergencyCards.map((card, i) => (
            <FeedbackCard key={i} {...card} index={i} />
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.35, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-col sm:flex-row gap-2 pt-0.5"
        >
          {isSuccess ? (
            <>
              <Button variant="emergency" size="sm" onClick={onLearn} fullWidth>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={13} weight="bold" />
                  Kenali Skala Kedaruratan
                </span>
              </Button>
              <Button variant="outline" size="sm" onClick={onAction} fullWidth>
                <span className="inline-flex items-center gap-1.5">
                  <ArrowClockwise size={13} weight="bold" />
                  Coba Skenario Lain
                </span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="emergency" size="sm" onClick={onAction} fullWidth>
                <span className="inline-flex items-center gap-1.5">
                  <ArrowLeft size={13} weight="bold" />
                  Kembali & Evaluasi
                </span>
              </Button>
              <Button variant="outline" size="sm" onClick={onLearn} fullWidth>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={13} weight="bold" />
                  Pelajari Skala Kedaruratan
                </span>
              </Button>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
