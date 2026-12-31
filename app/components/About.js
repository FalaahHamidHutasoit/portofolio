export default function About() {
  const timeline = [
    { year: "Juli 2026", title: "Presenter, IC-BESTS International Conference", desc: "Presentasi di konferensi internasional, Politeknik LP3I Jakarta" },
    { year: "2025", title: "Sertifikasi Database Administrator", desc: "Sertifikasi kompetensi BNSP — database yang saya gunakan dalam proyek-proyek web saya" },
    { year: "2024", title: "Sertifikat TOK (Tenaga Operator Komputer)", desc: "Sertifikasi kompetensi BNSP" },
    { year: "Saat ini", title: "Manajemen Informatika", desc: "Politeknik LP3I Jakarta" },
  ];

  const blocks = [
    {
      kicker: "Kenapa web + database",
      text: "Saya paling nyaman di web karena hasilnya terlihat langsung — tampilannya bisa digunakan orang, datanya rapi di belakang. Karena itu, sebagian besar proyek saya dibangun begitu: PHP / CodeIgniter 4 di belakang, MySQL di bawahnya, dari tampilan sampai database sebagai satu sistem yang utuh.",
    },
    {
      kicker: "Cara saya bekerja",
      text: "Saya mulai dari sisi yang digunakan orang terlebih dahulu: tampilan yang enak dilihat dan alur yang jelas. Setelah itu, saya masuk ke belakangnya — logika aplikasi yang terstruktur, database yang rapi, serta sistem yang efisien dan aman. Bagi saya, web yang bagus bukan hanya kodenya berjalan, tetapi juga tidak membingungkan penggunanya.",
    },
    {
      kicker: "Fokus saya saat ini",
      text: "Saat ini saya mahasiswa Manajemen Informatika di Politeknik LP3I Jakarta, sedang mendalami web & mobile development dan database. Saya terbuka untuk peluang kerja, proyek, atau kolaborasi — yang penting bisa belajar dan hasilnya benar-benar terpakai.",
    },
  ];

  return (
    <section id="about" className="bg-[#f3eee3] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-6 border-t-2 border-[#111111] pt-5 lg:grid-cols-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2457ff] lg:col-span-3">
            01 — Tentang saya
          </p>
          <div className="lg:col-span-9">
            <h2 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              Developer yang suka ngulik sampai ke <span className="text-[#2457ff]">database-nya.</span>
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-[#45413a]">
              Bukan hanya tampilan. Saya menangani sistemnya dari depan sampai belakang — dan itu yang membuat saya betah.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {blocks.map((block, index) => (
              <article key={block.kicker} className="grid gap-3 border-t border-[#111111] py-7 sm:grid-cols-[70px_1fr] sm:gap-6">
                <span className="font-mono text-xs font-bold text-[#2457ff]">0{index + 1}</span>
                <div>
                  <h3 className="mb-2 text-xl font-extrabold uppercase tracking-tight">{block.kicker}</h3>
                  <p className="max-w-2xl leading-relaxed text-[#45413a]">{block.text}</p>
                </div>
              </article>
            ))}

            <div className="grid border-y border-[#111111] sm:grid-cols-2">
              <div className="flex items-center gap-4 py-6 pr-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#111111] text-[#2457ff]">
                  <i className="fas fa-graduation-cap text-xl"></i>
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b665c]">Pendidikan</p>
                  <p className="font-bold">Manajemen Informatika</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t border-[#111111] py-6 sm:border-l sm:border-t-0 sm:pl-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#111111] text-[#2457ff]">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b665c]">Lokasi</p>
                  <p className="font-bold">Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-[#111111] bg-[#111111] p-6 text-[#f3eee3] shadow-[8px_8px_0_#2457ff] sm:p-7">
              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7d9bff]">Sekarang</p>
              <p className="text-xl font-extrabold leading-tight">Mahasiswa MI — Politeknik LP3I Jakarta</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">Terbuka untuk peluang kerja, proyek, dan kolaborasi.</p>
            </div>

            <h3 className="mb-2 mt-10 font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
              Perjalanan & Pencapaian
            </h3>
            <ol>
              {timeline.map((item) => (
                <li key={item.title} className="grid grid-cols-[92px_1fr] gap-4 border-t border-[#111111]/40 py-5">
                  <p className="font-mono text-[11px] font-bold uppercase leading-relaxed text-[#2457ff]">{item.year}</p>
                  <div>
                    <p className="font-bold leading-snug">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#6b665c]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
