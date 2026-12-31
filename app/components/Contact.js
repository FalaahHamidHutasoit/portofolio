'use client';
import { useState } from "react";
import { motion } from "framer-motion";

// ====== EDIT BAGIAN INI SAJA ======
const EMAIL = "falaahhamidhutasoit@gmail.com"; // ganti kalau email kamu beda
const WA_NUMBER = "6281342102246";              // format internasional tanpa 0 / +
const LINKEDIN = "https://www.linkedin.com/in/falaah-hamid-hutasoit-b21b29323/";
const GITHUB = "https://github.com/FalaahHamidHutasoit";
// ===================================

// Topik tinggal ketuk — ngisi subject + pembuka pesan otomatis,
// jadi orang nggak bingung mau nulis apa dulu.
const TOPICS = [
  { label: "Magang", subject: "Tawaran magang", starter: "Halo Falaah, saya ingin menawarkan kesempatan magang. " },
  { label: "Proyek / Freelance", subject: "Tawaran proyek", starter: "Halo Falaah, saya punya proyek dan ingin berdiskusi terlebih dahulu. " },
  { label: "Kolaborasi", subject: "Kolaborasi", starter: "Halo Falaah, saya ingin mengajak kolaborasi. " },
  { label: "Sekadar menyapa", subject: "Sekadar menyapa", starter: "Halo Falaah, saya melihat portofolio kamu dan ingin menyapa. " },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Pesan pembuka boleh diganti tiap ganti topik — tapi kalau user sudah
  // ngetik pesannya sendiri, jangan ditimpa. Pembuka dikenali karena isinya
  // persis salah satu starter di TOPICS.
  const isStarter = (msg) => !msg || TOPICS.some((t) => t.starter === msg);

  const pickTopic = (topic) => {
    setForm((prev) => ({
      ...prev,
      subject: topic.subject,
      message: isStarter(prev.message) ? topic.starter : prev.message,
    }));
  };

  const buildText = () =>
    `Halo Falaah, saya ${form.name || "(nama)"}.\n\n` +
    `${form.subject ? `Topik: ${form.subject}\n\n` : ""}` +
    `${form.message || "Saya ingin berdiskusi tentang..."}`;

  const sendWhatsApp = (e) => {
    e.preventDefault();
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildText())}`, "_blank", "noopener,noreferrer");
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const subject = form.subject || "Halo Falaah!";
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildText())}`;
  };

  const inputClass =
    "w-full border border-[#111111] bg-[#f8f4ea] px-4 py-3.5 text-[#111111] placeholder:text-[#8a8478] focus:outline-none focus:ring-2 focus:ring-[#2457ff]";

  return (
    <section id="contact" className="flex flex-col justify-between overflow-hidden bg-[#f3eee3]">
      <div className="mx-auto w-full max-w-7xl flex-grow px-4 pb-20 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mb-12 grid gap-6 border-t-2 border-[#111111] pt-5 lg:mb-16 lg:grid-cols-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2457ff] lg:col-span-3">
            06 — Hubungi saya
          </p>
          <div className="lg:col-span-9">
            <h2 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              Ngobrol dulu, <span className="text-[#2457ff]">tidak harus jadi proyek.</span>
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-[#45413a]">
              Punya tawaran magang, ide proyek, atau sekadar ingin bertanya soal code? Silakan chat — tidak ada
              kewajiban dan tidak ada formalitas. Kalau cocok, kita lanjut; kalau tidak, tetap bisa berkenalan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Falaah, saya melihat portofolio kamu!")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[#111111] bg-[#111111] p-6 text-[#f3eee3] shadow-[8px_8px_0_#2457ff] transition-transform hover:-translate-y-1 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7d9bff]">
                    Paling cepat dibalas
                  </p>
                  <p className="text-3xl font-black uppercase leading-none tracking-tight">Chat di WhatsApp</p>
                  <p className="mt-3 text-sm text-white/65">Biasanya dibalas &lt; 24 jam • WIB (Jakarta)</p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2457ff] text-2xl transition-transform group-hover:scale-110">
                  <i className="fab fa-whatsapp"></i>
                </span>
              </div>
              <p className="mt-6 border-t border-white/20 pt-4 font-mono text-sm">+62 813-4210-2246 →</p>
            </a>

            <div className="border border-[#111111] bg-[#f8f4ea] p-6">
              <a href={`mailto:${EMAIL}`} className="group flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#111111] text-[#2457ff] transition-colors group-hover:bg-[#2457ff] group-hover:text-white">
                  <i className="fas fa-envelope"></i>
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b665c]">
                    Email — untuk keperluan formal
                  </span>
                  <span className="block break-all text-sm font-bold group-hover:text-[#2457ff] sm:text-base">{EMAIL}</span>
                </span>
              </a>

              <div className="mt-5 flex items-center gap-4 border-t border-[#111111]/25 pt-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#111111] text-[#2457ff]">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b665c]">Lokasi</p>
                  <p className="text-sm font-bold sm:text-base">Jakarta, Indonesia</p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-[#111111]/25 pt-5">
                <span className="text-sm text-[#45413a]">Temukan saya juga di:</span>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Falaah" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111111] transition-colors hover:bg-[#2457ff] hover:text-white">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub Falaah" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111111] transition-colors hover:bg-[#111111] hover:text-white">
                  <i className="fab fa-github"></i>
                </a>
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#6b665c]">Setelah kamu menghubungi saya:</p>
              <ol className="border-b border-[#111111]/40">
                <li className="flex gap-4 border-t border-[#111111]/40 py-3 text-sm"><span className="font-mono font-bold text-[#2457ff]">01</span> Kamu kirim pesan — lewat WhatsApp atau form di samping.</li>
                <li className="flex gap-4 border-t border-[#111111]/40 py-3 text-sm"><span className="font-mono font-bold text-[#2457ff]">02</span> Saya balas, biasanya &lt; 24 jam.</li>
                <li className="flex gap-4 border-t border-[#111111]/40 py-3 text-sm"><span className="font-mono font-bold text-[#2457ff]">03</span> Kita ngobrol santai dulu, lalu lanjut kalau cocok.</li>
              </ol>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="border border-[#111111] bg-[#f8f4ea] p-6 shadow-[8px_8px_0_rgba(17,17,17,0.9)] sm:p-8 md:p-10 lg:col-span-7"
          >
            <h3 className="text-2xl font-black uppercase tracking-tight">Atau tulis di sini, saya yang akan menghubungi kamu</h3>
            <p className="mb-7 mt-2 text-sm text-[#6b665c]">Pilih topiknya dulu, pesannya akan terisi otomatis — tinggal kirim.</p>

            <div className="mb-6 flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() => pickTopic(topic)}
                  aria-pressed={form.subject === topic.subject}
                  className={`cursor-pointer rounded-full border border-[#111111] px-4 py-2 text-sm font-bold transition-colors ${
                    form.subject === topic.subject
                      ? "bg-[#2457ff] text-white"
                      : "bg-transparent hover:bg-[#111111] hover:text-white"
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>
            {form.subject && (
              <p className="mb-6 font-mono text-xs font-semibold text-[#2457ff]">Topik: {form.subject}</p>
            )}

            <form className="space-y-5" onSubmit={sendWhatsApp}>
              <div>
                <label htmlFor="name" className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Nama kamu</label>
                <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className={inputClass} placeholder="Siapa nama kamu?" required />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Pesan</label>
                <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} className={inputClass} placeholder="Halo Falaah, saya ingin bercerita soal..." required></textarea>
              </div>
              <p className="text-xs text-[#6b665c]">Pesan kamu tidak disimpan di mana pun — langsung terbuka di WhatsApp / email kamu.</p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="flex-1 rounded-full bg-[#111111] py-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2457ff]">
                  <i className="fab fa-whatsapp mr-2"></i> Kirim via WhatsApp
                </button>
                <button type="button" onClick={sendEmail} className="flex-1 rounded-full border border-[#111111] py-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-[#111111] hover:text-white">
                  <i className="fas fa-paper-plane mr-2"></i> Kirim via Email
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <footer className="mt-auto w-full bg-[#111111] py-8 text-[#f3eee3]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="font-sans text-lg font-black normal-case tracking-tight">FALAAH <sup className="font-mono text-[9px]">©{new Date().getFullYear()}</sup></p>
          <p className="text-white/55">Dibuat oleh Falaah — Jakarta, Indonesia</p>
        </div>
      </footer>
    </section>
  );
}
