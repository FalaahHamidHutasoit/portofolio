/* eslint-disable @next/next/no-img-element */
'use client';
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);


  const openCert = (cert) => {
    setModalImgFailed(false);
    setSelectedCert(cert);
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelectedCert(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const certificatesList = [
    {
      id: 1,
      title: "Sertifikasi Database Administrator",
      issuer: "Lembaga Sertifikasi / BNSP",
      date: "2025",
      icon: "fas fa-database",
      description: "Sertifikasi profesional yang memvalidasi kompetensi dalam merancang arsitektur database, optimasi query, manajemen penyimpanan, serta memastikan keamanan data pada sistem aplikasi.",
      image: "/cert-db.jpg" 
    },
    
    {
      id: 2,
      title: "Sertifikat TOK (Tenaga Operator Komputer)",
      issuer: "Lembaga Sertifikasi/ BNSP",
      date: "2024",
      icon: "fas fa-laptop-house",
      description: "Sertifikasi kompetensi yang membuktikan keahlian teknis dalam pengoperasian sistem komputer, manajemen berkas, efisiensi kerja digital, dan pemecahan masalah dasar pada perangkat keras & lunak.",
      image: "/sertifikat TOK.jpg"
    },

    {
      id: 3,
      title: "Presenter at IC-BESTS International Conference",
      issuer: "Politeknik LP3I Jakarta",
      date: "Juli 2026",
      icon: "fas fa-chalkboard-teacher", // Icon guru/presenter
      description: "Berpartisipasi aktif sebagai 'Member of Presenter' dalam ajang International Conference on Business, Economics, Technology, and Social (IC-BESTS) 2026. Pengalaman ini membuktikan kemampuan komunikasi profesional, public speaking, serta pemahaman komprehensif terhadap wawasan teknologi dan akademik global.",
      image: "/FALAAH HAMID HUTASOIT Member certificate_page-0001.jpg" // Ganti nama file ini sesuai dengan foto sertifikat yang kamu simpan di folder public
    }
  ];

  return (
    <section id="certificates" className="bg-[#ebe3d2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-6 border-t-2 border-[#111111] pt-5 lg:grid-cols-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2457ff] lg:col-span-3">
            05 — Credentials
          </p>
          <div className="lg:col-span-9">
            <h2 className="text-4xl font-black uppercase leading-none tracking-[-0.04em] sm:text-6xl">
              Sertifikat & <span className="text-[#2457ff]">Lisensi</span>
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-[#45413a]">
              Kredensial profesional untuk memvalidasi keahlian dan kompetensi teknis.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certificatesList.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ y: 32, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              role="button"
              tabIndex={0}
              aria-label={`Lihat sertifikat ${cert.title}`}
              className="group flex cursor-pointer flex-col border border-[#111111] bg-[#f8f4ea] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_#2457ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ebe3d2]"
              onClick={() => openCert(cert)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openCert(cert);
                }
              }}
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-[#111111] bg-[#ddd4c3]">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#111111]/40 text-3xl text-[#2457ff]">
                  <i className={cert.icon}></i>
                </span>
                <img
                  src={cert.image}
                  alt={`Sertifikat ${cert.title}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
                <span className="absolute left-4 top-4 bg-[#f3eee3] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#111111] text-xl text-[#2457ff]">
                    <i className={cert.icon}></i>
                  </span>
                  <span className="rounded-full border border-[#111111] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-black uppercase leading-tight tracking-tight transition-colors group-hover:text-[#2457ff]">
                  {cert.title}
                </h3>
                <p className="mb-4 mt-2 flex items-center gap-1.5 text-sm font-bold text-[#2457ff]">
                  <i className="fas fa-award text-xs"></i> {cert.issuer}
                </p>
                <p className="text-sm leading-relaxed text-[#45413a]">{cert.description}</p>

                <div className="mt-auto flex items-center justify-between border-t border-[#111111]/30 pt-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  <span>Lihat sertifikat</span>
                  <span className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              transition={{ type: "spring", bounce: 0.25, duration: 0.55 }}
              className="relative w-full max-w-4xl overflow-hidden border border-[#111111] bg-[#f3eee3] shadow-[10px_10px_0_#2457ff]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white transition-colors hover:bg-[#2457ff]"
              >
                <i className="fas fa-times"></i>
              </button>

              <div className="flex max-h-[80vh] w-full items-center justify-center overflow-y-auto bg-[#ddd4c3] p-2">
                {modalImgFailed ? (
                  <div className="flex min-h-[280px] w-full flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#111111] text-3xl text-[#2457ff]">
                      <i className="fas fa-image"></i>
                    </div>
                    <p className="text-base font-bold">Gambar sertifikat belum diunggah</p>
                    <p className="max-w-sm text-sm text-[#6b665c]">File gambar untuk sertifikat ini belum diunggah, jadi belum bisa ditampilkan di sini.</p>
                  </div>
                ) : (
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="h-auto w-full object-contain"
                    onError={() => setModalImgFailed(true)}
                  />
                )}
              </div>

              <div className="border-t border-[#111111] p-5 text-center">
                <h4 className="text-lg font-black uppercase tracking-tight">{selectedCert.title}</h4>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6b665c]">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
