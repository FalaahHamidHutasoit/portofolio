export default function TechStack() {
  const techList = [
  { name: "PHP", role: "backend", icon: "fab fa-php" },
  { name: "MySQL", role: "backend", icon: "fas fa-database" },
  { name: "CodeIgniter 4", role: "backend", icon: "fas fa-fire" },
  { name: "Next.js", role: "frontend", icon: "fab fa-react" },
  { name: "Tailwind CSS", role: "frontend", icon: "fab fa-css3-alt" },
  { name: "React Native", role: "mobile", icon: "fas fa-mobile-screen-button" },
  { name: "TypeScript", role: "mobile", icon: "fas fa-code" },
  { name: "Supabase", role: "backend", icon: "fas fa-bolt" },
  { name: "Git & GitHub", role: "tools", icon: "fab fa-github" },
];

  const marqueeItems = [...techList, ...techList, ...techList, ...techList];

  return (
    <section className="w-full overflow-hidden border-y border-[#111111] bg-[#111111] py-5 text-[#f3eee3]">
      <p className="mb-4 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
        {"// stack yang saya pakai"}
      </p>

      <div className="animate-marquee flex w-max items-center">
        {marqueeItems.map((tech, index) => (
          <div key={`${tech.name}-${index}`} className="mx-5 flex shrink-0 items-center gap-3">
            <i className={`${tech.icon} text-xl text-[#7d9bff]`}></i>
            <span className="text-lg font-extrabold uppercase tracking-tight">{tech.name}</span>
            <span className="font-mono text-[10px] font-medium lowercase tracking-[0.16em] text-white/45">
              {tech.role}
            </span>
            <span className="ml-5 text-[#2457ff]" aria-hidden="true">✳</span>
          </div>
        ))}
      </div>
    </section>
  );
}
