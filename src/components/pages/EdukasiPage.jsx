import { motion } from "framer-motion";
import {
  Phone,
  DeviceMobile,
  ArrowLeft,
  FireSimple,
  Buildings,
  Clock,
  ShieldCheck,
  ArrowRight,
  Siren,
  Heartbeat,
  FireTruck,
} from "@phosphor-icons/react";
import Card from "../ui/Card";
import { prioritasCards } from "../../data/cardsData";
import { edukasiPage } from "../../data/contents";

const easing = [0.32, 0.72, 0, 1];

function StepCard({ icon, label, desc, delay, arrow }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay, duration: 0.6, ease: easing }}
      className="relative group"
    >
      <div className="p-px rounded-xl bg-gradient-to-b from-black/8 to-transparent h-full">
        <div className="rounded-[calc(0.75rem-1px)] p-5 h-full backdrop-blur-xl bg-black/[0.03] border border-black/8">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-black/8 text-text-secondary">
            {icon}
          </div>
          <p className="text-sm font-semibold text-text-primary mb-1 tracking-tight">{label}</p>
          <p className="text-xs text-text-muted leading-relaxed">{desc}</p>
          {arrow && (
            <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-8 h-8 rounded-full bg-black/8 items-center justify-center border border-black/10 group-hover:bg-black/15 group-hover:border-black/20 transition-all duration-300">
              <ArrowRight size={14} className="text-text-muted group-hover:text-text-secondary transition-colors" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function EdukasiPage({ onBackToHome }) {
  return (
    <div
      className="min-h-[100dvh] relative"
      style={{
        background: "linear-gradient(180deg, #f8f9fa 0%, #fff5f5 10%, #ffe8e8 22%, #ffd4d4 35%, #fecaca 48%, #fde8e8 58%, #fff5f5 68%, #fef2f2 78%, #f8f9fa 86%, #f0f7ff 92%, #f8f9fa 100%)",
      }}
    >
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.018] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none animate-grain opacity-[0.006] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      <section className="relative px-6 pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-black/[0.03] blur-3xl pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/[0.05] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-emergency/[0.04] blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easing }}
          className="relative z-10 max-w-[1400px] mx-auto"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: easing }}
              className="inline-flex items-center gap-2 bg-black/5 text-text-secondary text-[11px] font-medium px-3 py-1.5 rounded-full border border-black/8 backdrop-blur-sm mb-6 tracking-wide"
            >
              <ShieldCheck size={14} weight="bold" />
              Panduan Kedaruratan
            </motion.div>

            <h1 className="text-3xl md:text-5xl font-bold leading-[1.05] mb-5 text-text-primary tracking-tight text-balance drop-shadow-sm">
              {edukasiPage.heroHeadline}
            </h1>

            <p className="text-text-secondary text-base md:text-lg max-w-xl leading-relaxed">
              {edukasiPage.heroSubheadline}
            </p>
          </div>
        </motion.div>
      </section>

      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-black/[0.02] blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easing }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 drop-shadow-sm tracking-tight">
              Matriks Skala Prioritas
            </h2>
            <div className="w-14 h-[3px] rounded-full bg-accent/60 mb-3" />
            <p className="text-text-muted text-sm max-w-md">
              Pahami tingkat risiko untuk mengambil keputusan yang tepat
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {prioritasCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: easing }}
              >
                <Card
                  badge={card.badge}
                  badgeColor={card.badgeColor}
                  title={card.level}
                  desc={card.desc}
                  cases={card.cases}
                  action={card.action}
                  actionColor={card.actionColor}
                  index={i}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-black/[0.02] blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easing }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-black/8 flex items-center justify-center backdrop-blur-sm border border-black/8">
                <Heartbeat size={16} weight="fill" className="text-emergency" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary drop-shadow-sm tracking-tight">
                {edukasiPage.dampakHeadline}
              </h2>
            </div>
            <div className="w-14 h-[3px] rounded-full bg-accent/60 ml-11 mb-10" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12">
              <StepCard
                icon={<FireSimple size={20} weight="fill" />}
                label="Laporan Non-Darurat"
                desc="1 unit terpakai untuk evakuasi kucing"
                delay={0.1}
                arrow
              />
              <StepCard
                icon={<Buildings size={20} weight="fill" />}
                label="Area Tanpa Proteksi"
                desc="Satu wilayah kehilangan coverage"
                delay={0.2}
                arrow
              />
              <StepCard
                icon={<Siren size={20} weight="fill" />}
                label="Insiden Besar Terlewat"
                desc="Unit terlambat, dampak meluas"
                delay={0.3}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5, ease: easing }}
              className="text-text-secondary leading-relaxed max-w-3xl text-sm md:text-base"
            >
              {edukasiPage.dampakBody}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full from-warning/5 to-transparent bg-gradient-radial blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easing }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-8 drop-shadow-sm tracking-tight">
              {edukasiPage.kontakHeadline}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mb-6">
              <a href="tel:112" className="block group">
                <div className="p-px rounded-xl bg-gradient-to-b from-emergency/40 to-transparent h-full">
                  <div className="rounded-[calc(0.75rem-1px)] bg-emergency p-5 h-full transition-all duration-300 group-hover:bg-emergency-hover shadow-[0_4px_20px_-4px_rgba(239,68,68,0.2)] group-hover:shadow-[0_8px_30px_-4px_rgba(239,68,68,0.3)]">
                    <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center mb-3 backdrop-blur-sm border border-white/10">
                      <Phone size={22} weight="fill" className="text-white" />
                    </div>
                    <p className="font-semibold text-base text-white">Call Center 112</p>
                    <p className="text-white/60 text-xs mt-1">Panggilan darurat 24 jam</p>
                  </div>
                </div>
              </a>

              <a
                href="https://jaki.jakarta.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="p-px rounded-xl bg-gradient-to-b from-black/[0.04] to-transparent h-full">
                  <div className="rounded-[calc(0.75rem-1px)] bg-surface-secondary/80 backdrop-blur-sm p-5 h-full border border-black/8 transition-all duration-300 group-hover:bg-surface-tertiary group-hover:border-black/15">
                    <div className="w-10 h-10 rounded-lg bg-black/8 flex items-center justify-center mb-3 backdrop-blur-sm border border-black/8">
                      <DeviceMobile size={22} weight="fill" className="text-warning" />
                    </div>
                    <p className="font-semibold text-base text-text-primary">Lapor via Aplikasi JAKI</p>
                    <p className="text-text-muted text-xs mt-1">Jakarta Kini, laporan digital</p>
                  </div>
                </div>
              </a>

              <a
                href="tel:082184823331"
                className="block group"
              >
                <div className="p-px rounded-xl bg-gradient-to-b from-accent/30 to-transparent h-full">
                  <div className="rounded-[calc(0.75rem-1px)] bg-surface-secondary/80 backdrop-blur-sm p-5 h-full border border-accent/20 transition-all duration-300 group-hover:bg-accent-soft group-hover:border-accent/40">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3 backdrop-blur-sm border border-accent/20">
                      <FireTruck size={22} weight="fill" className="text-accent" />
                    </div>
                    <p className="font-semibold text-base text-text-primary">Pemadam Jakarta Barat</p>
                    <p className="text-text-muted text-xs mt-1">0821-8482-3331</p>
                  </div>
                </div>
              </a>
            </div>

            <div className="inline-flex items-center gap-2 bg-black/5 text-text-secondary text-[11px] px-3 py-2 rounded-full border border-black/8 backdrop-blur-sm mb-6 tracking-wide">
              <Clock size={14} weight="bold" className="opacity-70" />
              <span>Bebas pulsa 24 jam non-stop</span>
            </div>

            <p className="text-text-muted text-sm max-w-xl leading-relaxed">
              {edukasiPage.footerNote}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="border-t border-black/8 px-6 py-5">
        <div className="max-w-[1400px] mx-auto">
          <motion.button
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-text-muted hover:text-text-secondary text-sm font-medium cursor-pointer transition-colors"
          >
            <ArrowLeft size={16} weight="bold" />
            Kembali ke halaman utama
          </motion.button>
        </div>
      </div>
    </div>
  );
}
