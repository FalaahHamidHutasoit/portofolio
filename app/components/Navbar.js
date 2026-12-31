"use client";
import { useState, useEffect } from "react";

const menuItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Pengalaman", id: "experience" },
  { name: "Sertifikat", id: "certificates" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = [...menuItems.map((m) => m.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (id) =>
    `relative pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
      active === id ? "text-[#2457ff]" : "text-[#111111] hover:text-[#2457ff]"
    }`;

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full border-b border-[#111111] bg-[#f3eee3]/90 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-[0_4px_0_rgba(17,17,17,0.08)]" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          <a href="#home" aria-label="Kembali ke atas" className="shrink-0 text-xl font-black tracking-tight text-[#111111]">
            FALAAH <sup className="font-mono text-[10px] font-semibold tracking-normal">©{new Date().getFullYear()}</sup>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {menuItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={linkClass(item.id)}>
                {item.name}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-[#2457ff] transition-all duration-300 ${
                    active === item.id ? "w-full" : "w-0"
                  }`}
                ></span>
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-[#2457ff]"></span>
              Jakarta, ID
            </span>
            <a
              href="#contact"
              className="rounded-full bg-[#111111] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2457ff]"
            >
              Hubungi Saya
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center text-2xl text-[#111111] md:hidden"
          >
            <i className={`fas ${isOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute left-0 w-full border-t border-[#111111] bg-[#f3eee3] md:hidden">
          <div className="px-4 py-3">
            {menuItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between border-b border-[#111111]/20 py-3.5 text-lg font-extrabold uppercase tracking-tight ${
                  active === item.id ? "text-[#2457ff]" : "text-[#111111]"
                }`}
              >
                <span>{item.name}</span>
                <span className="font-mono text-[11px]">0{index + 1} ↗</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 block rounded-full bg-[#111111] px-4 py-3.5 text-center font-mono text-xs font-bold uppercase tracking-[0.14em] text-white"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
