import { motion } from "framer-motion";
import { HandPalm, Trophy, Warning, Question, BookOpen, ArrowLeft, ArrowClockwise, Sparkle, Flame, MagnifyingGlass, FireExtinguisher, Phone, ShieldCheck, Cat, Bug, Package, FirstAid, Wrench, FirstAidKit, PersonSimpleWalk } from "@phosphor-icons/react";
import Button from "../ui/Button";
import { emergencyCards } from "../../data/cardsData";

const iconMap = {
  fire: "FireSimple",
  car: "Car",
  snake: "Biohazard",
  flame: "Flame",
  magnify: "MagnifyingGlass",
  extinguisher: "FireExtinguisher",
  shield: "ShieldCheck",
  phone: "Phone",
  cat: "Cat",
  lizard: "Bug",
  box: "Package",
  warning: "WarningIcon",
  medkit: "FirstAid",
  wrench: "Wrench",
  danger: "FireAlt",
  bandage: "FirstAidKit",
  walk: "PersonSimpleWalk",
};

const iconComponents = {
  FireSimple: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 23c-3.866 0-7-3.134-7-7 0-3.866 3.5-8 7-12 3.5 4 7 8.134 7 12 0 3.866-3.134 7-7 7z"/>
    </svg>
  ),
  Car: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 11l1.5-4.5h11L19 11M3 17h18v-5l-2.5-7h-13L3 12v5m2 0v2H3v-2m18 0v2h-2v-2"/>
    </svg>
  ),
  Biohazard: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 9a3 3 0 100 6 3 3 0 000-6z"/>
    </svg>
  ),
  Flame: ({ size }) => <Flame size={size} weight="fill" />,
  MagnifyingGlass: ({ size }) => <MagnifyingGlass size={size} weight="bold" />,
  FireExtinguisher: ({ size }) => <FireExtinguisher size={size} weight="fill" />,
  ShieldCheck: ({ size }) => <ShieldCheck size={size} weight="fill" />,
  Phone: ({ size }) => <Phone size={size} weight="fill" />,
  Cat: ({ size }) => <Cat size={size} weight="fill" />,
  Bug: ({ size }) => <Bug size={size} weight="fill" />,
  Package: ({ size }) => <Package size={size} weight="fill" />,
  WarningIcon: ({ size }) => <Warning size={size} weight="fill" />,
  FirstAid: ({ size }) => <FirstAid size={size} weight="fill" />,
  Wrench: ({ size }) => <Wrench size={size} weight="fill" />,
  FireAlt: ({ size }) => <Flame size={size} weight="fill" />,
  FirstAidKit: ({ size }) => <FirstAidKit size={size} weight="fill" />,
  PersonSimpleWalk: ({ size }) => <PersonSimpleWalk size={size} weight="bold" />,
};

function FeedbackCard({ icon, title, desc, index }) {
  const iconKey = iconMap[icon];
  const Icon = iconComponents[iconKey] || iconComponents.FireSimple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.25 + index * 0.06, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
    >
      <div className="p-px rounded-lg bg-gradient-to-b from-black/10 to-transparent h-full">
        <div className="rounded-[calc(0.5rem-1px)] p-2.5 h-full backdrop-blur-xl bg-black/[0.04] border border-black/8">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 bg-black/10 text-black/70">
              <Icon size={13} />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-semibold text-black/80 tracking-tight">{title}</h4>
              <p className="text-[10px] text-black/50 leading-tight mt-0.5">{desc}</p>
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
        gradient: "linear-gradient(160deg, #f8f9fa 0%, #f0fdf4 10%, #dcfce7 25%, #bbf7d0 45%, #86efac 65%, #4ade80 85%, #22c55e 100%)",
        badge: "Keputusan Tepat",
      }
    : {
        gradient: "linear-gradient(160deg, #f8f9fa 0%, #fef2f2 10%, #fee2e2 25%, #fecaca 45%, #fca5a5 65%, #f87171 85%, #ef4444 100%)",
        badge: "Evaluasi",
      };

  return (
    <div
      className="relative p-5 md:p-7 md:pt-9 overflow-hidden"
      style={{ background: theme.gradient }}
    >
      <div className="absolute inset-0 bg-black/[0.02] blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none animate-grain opacity-[0.006]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      <div className="relative z-10 space-y-4 md:space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-start gap-3 md:gap-4"
        >
          <div className="relative shrink-0">
            <div className="absolute inset-0 w-10 h-10 md:w-12 md:h-12 rounded-xl blur-lg bg-black/20" />
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center bg-black/10 backdrop-blur-sm border border-black/15">
              {isSuccess ? (
                <Trophy size={20} weight="fill" className="text-emerald-700" />
              ) : (
                <HandPalm size={20} weight="fill" className="text-red-700" />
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
                <Sparkle size={9} weight="fill" className="text-amber-600" />
              ) : (
                <Warning size={9} weight="fill" className="text-amber-600" />
              )}
            </motion.div>
          </div>

          <div className="min-w-0 pt-0.5">
            <span className="inline-block text-[9px] font-semibold px-2.5 py-0.5 rounded mb-1.5 tracking-[0.15em] uppercase bg-black/10 text-black/70 backdrop-blur-sm border border-black/8">
              {theme.badge}
            </span>
            <h2 className="text-sm md:text-base font-bold text-black/80 leading-snug text-balance drop-shadow-sm">
              {headline}
            </h2>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -8, filter: "blur(2px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.08, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="relative rounded-lg p-3.5 md:p-4 backdrop-blur-sm bg-black/[0.04] border border-black/8"
        >
          <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-black/15" />
          <div className="pl-3.5 text-xs md:text-sm text-black/70 leading-relaxed space-y-2">
            {body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.14, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-start gap-2"
        >
          <div className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 bg-black/10 text-black/70 backdrop-blur-sm border border-black/8">
            <Question size={10} weight="bold" />
          </div>
          <p className="text-xs md:text-sm font-semibold text-black/80 leading-snug drop-shadow-sm">
            {subHeadline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2"
        >
          {(popupData.cards || emergencyCards).map((card, i) => (
            <FeedbackCard key={i} {...card} index={i} />
          ))}
        </motion.div>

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
