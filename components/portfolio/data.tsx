
import {
  IkonRobot,
  IkonAI,
  IkonBuku,
  IkonAlat,
  IkonKode,
  IkonLapisan,
  IkonKilau,
  IkonWhatsApp,
  IkonEmail,
  IkonInstagram,
  IkonGitHub,
} from "./icons";

export const navigasi = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang Saya", href: "#about" },
  { label: "Teknologi", href: "#technology" },
  { label: "Proyek", href: "#projects" },
  { label: "Kontak", href: "#contact" },
];

export const teknologi = [
  { name: "HTML5", slug: "html5" },
  { name: "CSS", slug: "css" },
  { name: "JavaScript", slug: "javascript" },
  { name: "PHP", slug: "php" },
  { name: "Laravel", slug: "laravel" },
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Git", slug: "git" },
];

export const proyek = [
  {
    nomor: "01",
    judul: "EL-zard",
    deskripsi:
      "Website company profile EL Zard Digital dengan katalog produk, halaman detail, dan formulir kontak berbasis Laravel.",
    status: "Selesai",
    Ikon: IkonKode,
    cahaya: "from-sky-500/25",
    aksen: "text-sky-400",
    link: "https://github.com/BIBzzDev/EL-zard",
  },
  {
    nomor: "02",
    judul: "EL-tools",
    deskripsi:
      "Platform web serbaguna yang menghadirkan berbagai fitur berbasis AI, generator gambar, dan pengunduh video dalam satu tempat.",
    status: "Dalam Pengembangan",
    Ikon: IkonAlat,
    cahaya: "from-violet-500/25",
    aksen: "text-violet-400",
    link: "https://github.com/BIBzzDev/EL-tools",
  },
  {
    nomor: "03",
    judul: "EL-ai",
    deskripsi:
      "Aplikasi berbasis kecerdasan buatan (AI) yang dirancang untuk menghadirkan pengalaman interaksi digital yang cerdas, praktis, dan modern.",
    status: "Riset & Pengembangan",
    Ikon: IkonAI,
    cahaya: "from-emerald-500/25",
    aksen: "text-emerald-400",
    link: "https://github.com/BIBzzDev/EL_ai",
  },
  {
    nomor: "04",
    judul: "EL-store",
    deskripsi:
      "Website toko online modern yang dirancang untuk memudahkan pengguna menjelajahi produk dan melakukan aktivitas belanja secara digital.",
    status: "Dalam Pengembangan",
    Ikon: IkonLapisan,
    cahaya: "from-amber-500/25",
    aksen: "text-amber-400",
    link: "https://github.com/BIBzzDev/EL-store",
  },
];

export const keunggulan = [
  {
    ikon: IkonKode,
    judul: "Pengembangan Web",
    deskripsi: "Membangun situs web modern, responsif, dan fungsional.",
  },
  {
    ikon: IkonLapisan,
    judul: "Desain Kreatif",
    deskripsi: "Mengutamakan tampilan antarmuka yang bersih dan intuitif.",
  },
  {
    ikon: IkonKilau,
    judul: "Terus Belajar",
    deskripsi: "Selalu mengeksplorasi teknologi dan mengembangkan ide baru.",
  },
];

export const kontak = [
  {
    label: "WhatsApp",
    deskripsi: "+62 838-1882-551",
    href: "https://wa.me/628381882551",
    eksternal: true,
    Ikon: IkonWhatsApp,
    warnaIkon: "bg-emerald-400/10 text-emerald-400",
  },
  {
    label: "Email",
    deskripsi: "muhammadlabib895@gmail.com",
    href: "mailto:muhammadlabib895@gmail.com",
    eksternal: false,
    Ikon: IkonEmail,
    warnaIkon: "bg-sky-400/10 text-sky-400",
  },
  {
    label: "Instagram",
    deskripsi: "@BIBzz_0",
    href: "https://instagram.com/BIBzz_0",
    eksternal: true,
    Ikon: IkonInstagram,
    warnaIkon: "bg-pink-400/10 text-pink-400",
  },
  {
    label: "GitHub",
    deskripsi: "BIBzzDev",
    href: "https://github.com/BIBzzDev",
    eksternal: true,
    Ikon: IkonGitHub,
    warnaIkon: "bg-white/[0.07] text-white",
  },
];
