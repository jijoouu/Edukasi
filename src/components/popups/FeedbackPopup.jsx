import { motion } from "framer-motion";
import { HandPalm, Trophy, Warning, Question, BookOpen, ArrowLeft, ArrowClockwise, Sparkle, FireSimple, Car, Biohazard } from "@phosphor-icons/react";
import Button from "../ui/Button";
import { emergencyCards } from "../../data/cardsData";

const cardIconMap = { fire: FireSimple, car: Car, snake: Biohazard };

function FeedbackCard({ icon, title, desc, index, isSuccess }) {
  const Icon = cardIconMap[icon] || FireSimple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.35 + index * 0.07, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
    >
      <div className="p-px rounded-xl bg-gradient-to-b from-white/20 to-transparent h-full">
        <div className="rounded-[calc(0.75rem-1px)] p-3.5 h-full backdrop-blur-xl bg-white/[0.06] border border-white/10">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-white/15 text-white">
              <Icon size={16} weight="fill" />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-white/90 mb-0.5">{title}</h4>
              <p className="text-xs text-white/60 leading-relaxed">{desc}</p>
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
      className="relative p-6 md:p-8 md:pt-10 overflow-hidden"
      style={{ background: theme.gradient }}
    >
      {/* Decorative orbs — warm/amber for success, blue-amber for failure */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-start gap-4 md:gap-6 mb-6 md:mb-8"
        >
          <div className="relative shrink-0">
            <div className="absolute inset-0 w-14 h-14 md:w-16 md:h-16 rounded-2xl blur-xl bg-white/30" />
            <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/20">
              {isSuccess ? (
                <Trophy size={28} weight="fill" className="text-white" />
              ) : (
                <HandPalm size={28} weight="fill" className="text-white" />
              )}
            </div>
            <motion.div
              animate={isSuccess
                ? { rotate: 360, scale: [1, 1.15, 1] }
                : { opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }
              }
              transition={{ repeat: Infinity, duration: isSuccess ? 3 : 2, ease: "easeInOut" }}
              className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-lg"
            >
              {isSuccess ? (
                <Sparkle size={11} weight="fill" className="text-orange-600" />
              ) : (
                <Warning size={11} weight="fill" className="text-amber-600" />
              )}
            </motion.div>
          </div>

          <div className="min-w-0 pt-1">
            <span className="inline-block text-[10px] font-semibold px-2.5 py-1 rounded-md mb-2 tracking-[0.15em] uppercase bg-white/15 text-white/90 backdrop-blur-sm">
              {theme.badge}
            </span>
            <h2 className="text-lg md:text-xl font-bold text-white leading-snug text-balance drop-shadow-sm">
              {headline}
            </h2>
          </div>
        </motion.div>

        {/* Body */}
        <motion.div
          initial={{ opacity: 0, x: -12, filter: "blur(4px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="relative rounded-xl p-5 mb-6 md:mb-8 backdrop-blur-sm bg-white/[0.05] border border-white/10"
        >
          <div className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-white/30" />
          <div className="pl-4 text-sm md:text-base text-white/80 leading-relaxed space-y-3">
            {body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.18, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-start gap-3 mb-5 md:mb-6"
        >
          <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 bg-white/15 text-white backdrop-blur-sm">
            <Question size={12} weight="bold" />
          </div>
          <p className="text-sm font-semibold text-white/90 leading-snug drop-shadow-sm">
            {subHeadline}
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 md:mb-8"
        >
          {emergencyCards.map((card, i) => (
            <FeedbackCard key={i} {...card} index={i} isSuccess={isSuccess} />
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.45, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-col sm:flex-row gap-3 pt-1"
        >
          {isSuccess ? (
            <>
              <Button variant="emergency" size="md" onClick={onLearn} fullWidth>
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={15} weight="bold" />
                  Kenali Skala Kedaruratan
                </span>
              </Button>
              <Button variant="outline" size="md" onClick={onAction} fullWidth>
                <span className="inline-flex items-center gap-2">
                  <ArrowClockwise size={15} weight="bold" />
                  Coba Skenario Lain
                </span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="emergency" size="md" onClick={onAction} fullWidth>
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft size={15} weight="bold" />
                  Kembali & Evaluasi
                </span>
              </Button>
              <Button variant="outline" size="md" onClick={onLearn} fullWidth>
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={15} weight="bold" />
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
