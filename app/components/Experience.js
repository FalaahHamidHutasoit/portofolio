'use client';
import { motion, useReducedMotion } from "framer-motion";

const highlights = [
  "Mengoperasikan sistem Digital Indo untuk input harga vendor dan harga jual, data resi outbound, tanda terima invoice, anggaran harian, serta verifikasi resi melalui track and tracing.",
  "Membuat faktur pajak keluaran dan e-Bupot melalui Coretax sesuai dokumen dan penugasan divisi.",
  "Merapikan dan menggabungkan rekap Laporan Harian Inkaso (LHI) serta data penjualan 2022–2024 menggunakan Excel.",
  "Menganalisis alur sistem informasi keuangan dan operasional perusahaan, lalu mendokumentasikannya dalam flowchart, use case diagram, dan activity diagram.",
];

const tools = ["Digital Indo", "Coretax", "Microsoft Excel", "UML"];

export default function Experience() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.55, ease: "easeOut" },
    },
  };

  return (
    <section id="experience" className="overflow-hidden bg-[#111111] py-20 text-[#f3eee3] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={container}
        >
          <div className="mb-12 grid gap-6 border-t-2 border-[#f3eee3] pt-5 lg:grid-cols-12">
            <motion.p
              variants={item}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7d9bff] lg:col-span-3"
            >
              04 — Pengalaman
            </motion.p>
            <motion.h2
              variants={item}
              className="max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:col-span-9"
            >
              Dari proses bisnis, sampai ke <span className="text-[#7d9bff]">sistemnya.</span>
            </motion.h2>
          </div>

          <article className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div variants={item} className="lg:col-span-4">
              <p className="font-mono text-[11px] font-bold uppercase leading-relaxed tracking-[0.18em] text-[#7d9bff]">
                Agustus – November 2026
              </p>
              <p className="mt-4 text-2xl font-black uppercase leading-tight tracking-tight">
                PT Berkah Bersama Insani
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                BBI Logistics — perusahaan jasa pengiriman dan logistik di Jakarta.
              </p>
              <div className="mt-7 space-y-3 border-t border-white/20 pt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                <p>Kuliah Kerja Industri (KKI)</p>
                <p>Divisi Finance &amp; Accounting</p>
                <p>Durasi 3 bulan</p>
              </div>
            </motion.div>

            <div className="lg:col-span-8">
              <motion.h3
                variants={item}
                className="text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl"
              >
                Magang Finance &amp; Accounting
              </motion.h3>
              <motion.p variants={item} className="mt-5 max-w-3xl leading-relaxed text-white/70">
                Saya ditempatkan di divisi Finance &amp; Accounting dan bekerja langsung dengan
                data keuangan serta operasional pengiriman. Pengalaman ini menghubungkan pemahaman
                proses bisnis dengan analisis sistem informasi — sesuai dengan latar belakang saya
                di Manajemen Informatika.
              </motion.p>

              <ul className="mt-9">
                {highlights.map((highlight, index) => (
                  <motion.li
                    key={highlight}
                    variants={item}
                    className="group grid gap-3 border-t border-white/20 py-5 transition-colors last:border-b hover:bg-white/[0.03] sm:grid-cols-[56px_1fr] sm:gap-5"
                  >
                    <span className="font-mono text-xs font-bold text-[#7d9bff] transition-transform duration-300 group-hover:translate-x-1">
                      0{index + 1}
                    </span>
                    <p className="max-w-3xl leading-relaxed text-white/80">{highlight}</p>
                  </motion.li>
                ))}
              </ul>

              <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/40 px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-[#7d9bff] hover:text-[#7d9bff]"
                  >
                    {tool}
                  </span>
                ))}
              </motion.div>

              <motion.p
                variants={item}
                className="mt-8 max-w-3xl border-t border-white/20 pt-5 text-sm leading-relaxed text-white/60"
              >
                Hasil kegiatan ini saya tuangkan dalam laporan KKI berjudul{" "}
                <span className="font-semibold text-[#f3eee3]">
                  “Analisis Sistem Informasi Keuangan dan Operasional pada PT Berkah Bersama
                  Insani”
                </span>{" "}
                dan telah disetujui oleh dosen pembimbing.
              </motion.p>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
