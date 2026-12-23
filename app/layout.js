import "./globals.css";

export const metadata = {
  title: "Falaah Hamid Hutasoit | Web & Mobile Developer",
  description:
    "Portofolio Falaah Hamid Hutasoit, Web & Mobile Developer dari Jakarta. PHP, CodeIgniter 4, MySQL, Next.js, React Native, dan Supabase.",
  openGraph: {
    title: "Falaah Hamid Hutasoit | Web & Mobile Developer",
    description:
      "Lihat project, skill, dan sertifikasi Falaah Hamid Hutasoit, Web & Mobile Developer dari Jakarta.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
