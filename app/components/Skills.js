'use client';
import { motion } from "framer-motion";

export default function Skills() {
  const categories = [
  {
    title: "Web & Mobile Development",
    icon: "fas fa-code",
    items: ["PHP", "CodeIgniter 4 (MVC)", "Next.js & React", "Tailwind CSS", "React Native & Expo", "TypeScript"],
    usedInLabel: "Dipakai di",
    usedIn: "RELASKA • Taskly • Sistem POS • Finance Tracker • Futsal Booking",
  },
  {
    title: "Databases & Storage",
    icon: "fas fa-database",
    items: ["MySQL", "Supabase", "Database Design", "Query Optimization", "CRUD Architecture"],
    usedInLabel: "Dipakai di",
    usedIn: "Proyek-proyek web • Taskly (Supabase) • Sertifikat BNSP Database Administrator (2025)",
  },
  {
    title: "Cyber Security & Tools",
    icon: "fas fa-shield-alt",
    items: ["Network Security", "Vulnerability Assessment", "Wireshark Monitoring", "Git & GitHub"],
    usedInLabel: "Konteks",
    usedIn: "Tools belajar matkul Semester 3 • Git & GitHub dipakai di semua proyek",
  },
];

  return (
    <section id="skills" className="bg-[#ebe3d2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-5 border-t-2 border-[#111111] pt-5 lg:grid-cols-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2457ff] lg:col-span-3">
            02 — Skills
          </p>
          <h2 className="text-4xl font-black uppercase leading-none tracking-[-0.04em] sm:text-6xl lg:col-span-9">
            Skill & <span className="text-[#2457ff]">Expertise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {categories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ y: 28, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
              className="group flex flex-col border border-[#111111] bg-[#f8f4ea] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_#2457ff] sm:p-7"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <span className="font-mono text-xs font-bold text-[#2457ff]">0{index + 1}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#111111] text-xl transition-colors group-hover:bg-[#2457ff] group-hover:text-white">
                  <i className={category.icon}></i>
                </span>
              </div>

              <h3 className="mb-6 text-2xl font-black uppercase leading-tight tracking-tight">{category.title}</h3>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="rounded-full border border-[#111111] px-3.5 py-1.5 text-sm font-semibold">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="border-t border-[#111111]/30 pt-4">
                  <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#2457ff]">
                    {category.usedInLabel}:
                  </p>
                  <p className="text-sm leading-relaxed text-[#45413a]">{category.usedIn}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
