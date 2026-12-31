/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";

const projectList = [
  {
    id: 1,
    icon: "fas fa-store",
    coverText: "E-Commerce RELASKA",
    title: "Sistem Katalog & E-Commerce Sparepart",
    bgGradient: "from-cyan-500 to-blue-600",
    image: "/projects/relaska.jpg", // screenshot homepage RELASKA (toko), 1917x910
    techs: ["CodeIgniter 4", "MySQL"],
    description:
      "Platform e-commerce yang dirancang khusus untuk penjualan dan manajemen katalog sparepart komputer. Dilengkapi pengelolaan inventaris yang efisien, pencarian produk dinamis, dan struktur database yang teroptimasi untuk performa tinggi.",
    focus: "Katalog produk, inventaris, dan pencarian sparepart.",
    learned: "Menyusun database produk dan alur pengelolaan katalog yang rapi.",
    links: { demo: "https://relaska.my.id/", github: "https://github.com/FalaahHamidHutasoit/relaska-computer" },
  },
  {
    id: 2,
    icon: "fas fa-list-check",
    coverText: "Taskly",
    title: "Taskly — Task Management App",
    bgGradient: "from-violet-600 to-indigo-800",
    image: "",
    techs: ["React Native", "Expo", "TypeScript", "Supabase"],
    description:
      "Aplikasi mobile untuk mengelola tugas harian dengan login dan register, dashboard, pencarian, filter status dan prioritas, kalender deadline, kategori berwarna, profil pengguna, serta tema terang dan gelap.",
    focus: "Tugas, kategori, deadline, kalender, dan profil pengguna.",
    learned: "Autentikasi Supabase, data per pengguna, dan pengelolaan state aplikasi mobile.",
    links: { demo: "#", github: "https://github.com/FalaahHamidHutasoit/taskly-app" },
  },
  {
    id: 3,
    icon: "fas fa-futbol",
    coverText: "Futsal Booking System",
    title: "Futsal Field Booking System",
    bgGradient: "from-blue-600 to-indigo-800",
    image: "",
    techs: ["React", "Next.js", "Prisma ORM", "MySQL"],
    description:
      "Sistem manajemen komprehensif untuk pemesanan lapangan futsal, pengelolaan jadwal, dan pemrosesan pembayaran secara aman.",
    focus: "Jadwal lapangan dan proses pemesanan futsal.",
    learned: "Menghubungkan Next.js, Prisma ORM, dan MySQL dalam satu alur booking.",
    links: { demo: "#", github: "https://github.com/FalaahHamidHutasoit/Futsal-Web" },
  },
  {
    id: 4,
    icon: "fas fa-cash-register",
    coverText: "Sistem POS",
    title: "Sistem Point of Sale (POS)",
    bgGradient: "from-orange-500 to-amber-500",
    image: "",
    techs: ["CodeIgniter 4", "MySQL"],
    description:
      "Aplikasi Point of Sale dan manajemen inventaris untuk operasional. Dilengkapi penanganan transaksi kasir, cetak struk otomatis, serta modul stock opname untuk melacak ketersediaan bahan baku dan riwayat keluar-masuk barang secara real-time.",
    focus: "Transaksi kasir, stok barang, dan cetak struk.",
    learned: "Menjaga data transaksi dan stok tetap sinkron saat barang keluar-masuk.",
    links: { demo: "#", github: "https://github.com/FalaahHamidHutasoit/Point-Of-Sale-System" },
  },
  {
    id: 5,
    icon: "fas fa-wallet",
    coverText: "Finance Tracker",
    title: "Sistem Manajemen Kas & Keuangan",
    bgGradient: "from-emerald-500 to-green-600",
    image: "",
    techs: ["CodeIgniter 4", "MySQL"],
    description:
      "Aplikasi web cash management untuk mencatat pemasukan, melacak pengeluaran, dan menghitung saldo secara presisi. Mengimplementasikan struktur aplikasi yang solid dengan pelaporan transaksi komprehensif untuk memantau arus kas.",
    focus: "Pemasukan, pengeluaran, dan saldo kas.",
    learned: "Menyusun pencatatan transaksi agar arus kas mudah ditelusuri.",
    links: { demo: "#", github: "https://github.com/FalaahHamidHutasoit/Finance-Tracker" },
  },
  {
    id: 6,
    icon: "fas fa-user-graduate",
    coverText: "Sistem Plotting Akademik",
    title: "Sistem Plotting Akademik Dosen dan Mahasiswa",
    bgGradient: "from-violet-500 to-indigo-600",
    image: "",
    techs: ["PHP Native", "MySQL"],
    description:
      "Sistem informasi akademik berbasis web untuk mengotomatisasi pemetaan dosen pembimbing dengan mahasiswa. Menonjolkan efisiensi manipulasi database relasional dan pengelolaan data yang terstruktur.",
    focus: "Pemetaan dosen pembimbing dengan mahasiswa.",
    learned: "Mengolah relasi data akademik yang terstruktur di MySQL.",
    links: { demo: "#", github: "https://github.com/FalaahHamidHutasoit/Ploting-Dosen" },
  },
  {
    id: 7,
    icon: "fas fa-newspaper",
    coverText: "Portal Berita",
    title: "Sistem Informasi Berita",
    bgGradient: "from-slate-600 to-slate-800",
    image: "/projects/portal-berita.jpg",
    techs: ["PHP Native", "MySQL"],
    description:
      "Portal berita berbasis web dengan pengelolaan artikel (CRUD), kategorisasi konten, dan manajemen media melalui dashboard admin yang terintegrasi.",
    focus: "Artikel, kategori, dan media portal berita.",
    learned: "Mengelola konten lewat CRUD dan dashboard admin.",
    links: { demo: "#", github: "https://github.com/FalaahHamidHutasoit/Portal-Berita" },
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projectList : projectList.slice(0, 3);

  return (
    <section id="projects" className="bg-[#f3eee3] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-6 border-t-2 border-[#111111] pt-5 lg:grid-cols-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2457ff] lg:col-span-3">
            03 — Selected Work
          </p>
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <h2 className="text-5xl font-black uppercase leading-none tracking-[-0.045em] sm:text-7xl">
                Projects<span className="text-[#2457ff]">.</span>
              </h2>
              <button
                onClick={() => setShowAll(!showAll)}
                className="rounded-full border border-[#111111] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-[#111111] hover:text-white"
              >
                {showAll ? "Tampilkan Lebih Sedikit" : `Lihat Semua (${projectList.length})`} ↗
              </button>
            </div>
            <p className="mt-5 max-w-2xl leading-relaxed text-[#45413a]">
              Beberapa sistem yang pernah saya bangun, dari e-commerce dan aplikasi mobile sampai aplikasi kasir.
            </p>
          </div>
        </div>

        <div className="border-b-2 border-[#111111]">
          {displayedProjects.map((project) => {
            const hasDemo = project.links.demo !== "#";
            const hasGithub = project.links.github !== "#";
            const index = String(project.id).padStart(2, "0");

            return (
              <article
                key={project.id}
                className="group grid gap-6 border-t border-[#111111] py-8 transition-colors hover:bg-[#f8f4ea] lg:grid-cols-12 lg:gap-8 lg:px-4"
              >
                <div className="flex items-start justify-between lg:col-span-1">
                  <span className="font-mono text-sm font-bold text-[#2457ff]">{index}</span>
                  {hasDemo && (
                    <span className="rounded-full bg-[#2457ff] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white lg:hidden">
                      Live
                    </span>
                  )}
                </div>

                <div className="lg:col-span-6">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.techs.map((tech) => (
                      <span key={tech} className="rounded-full border border-[#111111]/50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em]">
                        {tech}
                      </span>
                    ))}
                    {hasDemo && (
                      <span className="hidden rounded-full bg-[#2457ff] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white lg:inline-block">
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className="max-w-2xl text-3xl font-black uppercase leading-[0.98] tracking-[-0.035em] transition-colors group-hover:text-[#2457ff] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-relaxed text-[#45413a]">{project.description}</p>

                  <div className="mt-6 grid gap-4 border-t border-[#111111]/30 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#2457ff]">Fokus</p>
                      <p className="text-sm leading-relaxed">{project.focus}</p>
                    </div>
                    <div>
                      <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#2457ff]">Dipelajari</p>
                      <p className="text-sm leading-relaxed">{project.learned}</p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {hasDemo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#111111] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2457ff]"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {hasGithub && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#111111] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#111111] hover:text-white"
                      >
                        <i className="fab fa-github mr-2"></i>Source Code
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className={`relative aspect-[16/10] overflow-hidden border border-[#111111] bg-gradient-to-br ${project.bgGradient} shadow-[6px_6px_0_rgba(17,17,17,0.9)] transition-transform duration-300 group-hover:-translate-y-1`}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`Screenshot ${project.title}`}
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <>
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "20px 20px" }}
                        ></div>
                        <i className={`${project.icon} absolute -bottom-8 -right-3 text-[10rem] text-white/15`}></i>
                        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
                          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/15 text-3xl backdrop-blur-sm">
                            <i className={project.icon}></i>
                          </span>
                          <p className="text-2xl font-black uppercase tracking-tight sm:text-3xl">{project.coverText}</p>
                        </div>
                      </>
                    )}
                    <span className="absolute right-4 top-3 font-mono text-4xl font-black text-white/30">{index}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
