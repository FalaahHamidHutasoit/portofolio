/* eslint-disable @next/next/no-img-element */
export default function Hero() {
  const currentYear = new Date().getFullYear();
  const socials = [
    { icon: "fab fa-github", label: "GitHub", href: "https://github.com/FalaahHamidHutasoit" },
    { icon: "fab fa-linkedin-in", label: "LinkedIn", href: "https://www.linkedin.com/in/falaah-hamid-hutasoit-b21b29323/" },
  ];

  const stats = [
    { value: "7", label: "Projects" },
    { value: "2", label: "Sertifikasi BNSP" },
    { value: "1", label: "Konferensi Internasional" },
  ];

  const selectedWork = [
    { index: "01", title: "RELASKA", type: "E-Commerce" },
    { index: "02", title: "TASKLY", type: "Mobile App" },
    { index: "03", title: "FUTSAL BOOKING", type: "Web System" },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-[#f3eee3] pb-14 pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]">
                <span className="h-px w-8 bg-[#2457ff]"></span>
                Web & Mobile Developer
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2457ff]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2457ff] opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2457ff]"></span>
                </span>
                Available to work
              </span>
            </div>

            <h1 className="font-black uppercase leading-[0.86] tracking-[-0.055em] text-[#111111]">
              <span className="block text-[17vw] sm:text-8xl lg:text-[7.5rem] xl:text-[8.5rem]">Falaah</span>
              <span className="block text-[17vw] text-[#2457ff] sm:text-8xl lg:text-[7.5rem] xl:text-[8.5rem]">Hamid</span>
            </h1>

            <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <h2 className="mb-3 text-2xl font-extrabold tracking-tight">Web & Mobile Developer</h2>
                <p className="max-w-xl leading-relaxed text-[#45413a]">
                  Mahasiswa Manajemen Informatika yang suka membangun aplikasi web yang rapi, aman, dan nyaman dipakai,
                  dari tampilan sampai database.
                </p>
              </div>
              <p className="hidden font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[#6b665c] sm:block">
                Portfolio
                <span className="block">2024 — {currentYear}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2457ff]"
              >
                Lihat Project <span aria-hidden="true">↗</span>
              </a>
              <a
                href="/CV FALAAH.pdf"
                download="CV FALAAH.pdf"
                className="flex items-center justify-center gap-2 rounded-full border border-[#111111] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:bg-[#111111] hover:text-white"
              >
                Download CV <i className="fas fa-download text-[10px]"></i>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111] transition-colors hover:bg-[#2457ff] hover:text-white"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
              <a href="#contact" className="ml-1 text-sm font-semibold underline decoration-[#2457ff] decoration-2 underline-offset-4 hover:text-[#2457ff]">
                Atau langsung hubungi saya →
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 border-y border-[#111111]">
              {stats.map((stat, index) => (
                <div key={stat.label} className={`py-5 pr-3 ${index > 0 ? "border-l border-[#111111] pl-4 sm:pl-6" : ""}`}>
                  <p className="text-3xl font-black tracking-tight sm:text-4xl">{stat.value}</p>
                  <p className="mt-1 font-mono text-[10px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-[#6b665c] sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-5 lg:pt-4">
            <span className="absolute -top-7 right-2 text-3xl font-light text-[#2457ff]" aria-hidden="true">✳</span>
            <div className="relative mx-auto w-full max-w-[430px] rotate-1">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#2457ff]" aria-hidden="true"></div>
              <div className="relative aspect-[4/5] overflow-hidden border border-[#111111] bg-[#ddd4c3]">
                <img
                  src="/falaah.jpg"
                  alt="Foto Falaah Hamid Hutasoit"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
            <p className="mx-auto mt-6 flex max-w-[430px] items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#45413a] sm:text-[11px]">
              <span className="h-px w-8 bg-[#111111]"></span>
              Falaah Hamid Hutasoit — Jakarta
            </p>
          </div>
        </div>

        <div className="mt-16 border-t-2 border-[#111111]">
          <div className="flex items-center justify-between py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px]">
            <span className="flex items-center gap-2"><span className="h-px w-5 bg-[#2457ff]"></span> Selected Work</span>
            <span>(2024 — {currentYear})</span>
          </div>
          {selectedWork.map((work) => (
            <a
              key={work.index}
              href="#projects"
              className="group grid grid-cols-[42px_1fr_auto] items-center gap-3 border-t border-[#111111]/40 py-4 transition-colors hover:bg-[#111111] hover:px-3 hover:text-white sm:grid-cols-[70px_1fr_auto_40px]"
            >
              <span className="font-mono text-xs">{work.index}</span>
              <span className="text-lg font-extrabold uppercase tracking-tight sm:text-2xl">
                {work.title} <span className="font-medium text-[#6b665c] group-hover:text-white/60">— {work.type}</span>
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] sm:block">View</span>
              <span className="text-right text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
