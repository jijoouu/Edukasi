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
      <div className="p-px rounded-xl bg-gradient-to-b from-white/20 to-transparent h-full">
        <div className="rounded-[calc(0.75rem-1px)] p-5 h-full backdrop-blur-xl bg-white/[0.06] border border-white/10">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-white/15 text-white">
            {icon}
          </div>
          <p className="text-sm font-semibold text-white/90 mb-1">{label}</p>
          <p className="text-xs text-white/60">{desc}</p>
          {arrow && (
            <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-8 h-8 rounded-full bg-white/10 items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
              <ArrowRight size={14} className="text-white/60 group-hover:text-white transition-colors" />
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
      className="min-h-[100dvh]"
      style={{
        background: "linear-gradient(180deg, #1c0a0a 0%, #3b0d0d 12%, #7f1d1d 25%, #b91c1c 38%, #991b1b 50%, #7f1d1d 60%, #4a0d0d 72%, #1e0a0a 82%, #1e293b 92%, #0f172a 100%)",
      }}
    >
      {/* Noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.02] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* ── Hero ── */}
      <section className="relative px-6 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/[0.04] blur-3xl pointer-events-none" />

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
              className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-medium px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm mb-6"
            >
              <ShieldCheck size={14} weight="bold" />
              Panduan Kedaruratan
            </motion.div>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5 text-white tracking-tight text-balance drop-shadow-sm">
              {edukasiPage.heroHeadline}
            </h1>

            <p className="text-white/70 text-base md:text-lg max-w-xl leading-relaxed">
              {edukasiPage.heroSubheadline}
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── Matriks Prioritas ── */}
      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easing }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 drop-shadow-sm">
              Matriks Skala Prioritas
            </h2>
            <div className="w-12 h-0.5 rounded-full bg-white/40 mb-3" />
            <p className="text-white/60 text-sm max-w-md">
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
                <div className="p-px rounded-xl bg-gradient-to-b from-white/[0.06] to-transparent h-full">
                  <div className="rounded-[calc(0.75rem-1px)] bg-surface-secondary h-full border border-white/[0.04]">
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
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dampak Operasional ── */}
      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easing }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center backdrop-blur-sm">
                <Heartbeat size={16} weight="fill" className="text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-sm">
                {edukasiPage.dampakHeadline}
              </h2>
            </div>
            <div className="w-12 h-0.5 rounded-full bg-white/30 ml-11 mb-10" />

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
              className="text-white/70 leading-relaxed max-w-3xl text-sm md:text-base"
            >
              {edukasiPage.dampakBody}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Saluran Pelaporan ── */}
      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full bg-warning/[0.03] blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easing }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 drop-shadow-sm">
              {edukasiPage.kontakHeadline}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mb-6">
              <a href="tel:112" className="block group">
                <div className="p-px rounded-xl bg-gradient-to-b from-emergency/40 to-transparent h-full">
                  <div className="rounded-[calc(0.75rem-1px)] bg-emergency p-5 h-full transition-all duration-300 group-hover:bg-emergency-hover">
                    <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center mb-3 backdrop-blur-sm">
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
                <div className="p-px rounded-xl bg-gradient-to-b from-white/[0.06] to-transparent h-full">
                  <div className="rounded-[calc(0.75rem-1px)] bg-surface-secondary p-5 h-full border border-white/[0.04] transition-all duration-300 group-hover:bg-surface-tertiary">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-3 backdrop-blur-sm">
                      <DeviceMobile size={22} weight="fill" className="text-warning" />
                    </div>
                    <p className="font-semibold text-base text-white">Lapor via Aplikasi JAKI</p>
                    <p className="text-white/60 text-xs mt-1">Jakarta Kini, laporan digital</p>
                  </div>
                </div>
              </a>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs px-3 py-2 rounded-full border border-white/10 backdrop-blur-sm mb-6">
              <Clock size={14} weight="bold" />
              <span>Bebas pulsa 24 jam non-stop</span>
            </div>

            <p className="text-white/60 text-sm max-w-xl">
              {edukasiPage.footerNote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <div className="border-t border-white/[0.06] px-6 py-5">
        <div className="max-w-[1400px] mx-auto">
          <motion.button
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium cursor-pointer transition-colors"
          >
            <ArrowLeft size={16} weight="bold" />
            Kembali ke halaman utama
          </motion.button>
        </div>
      </div>
    </div>
  );
}
