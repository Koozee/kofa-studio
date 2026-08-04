import type { ImageMetadata } from "astro";

export interface Service {
    title: string;
    icon: ImageMetadata;
    description: string;
    variant?: "blue" | "green" | "yellow" | "brown" | "purple";
    class?: string;
}

import animasiServiceIcon from "../assets/icons/animasi-service.webp";
import devServiceIcon from "../assets/icons/dev-service.webp";
import documentServiceIcon from "../assets/icons/document-service.webp";
import gameServiceIcon from "../assets/icons/game-service.webp";
import otherServiceIcon from "../assets/icons/other-service.webp";

export const SERVICES: Service[] = [
    {
        title: "Buat Website & Aplikasi",
        description:
            "Pembuatan website, aplikasi, dan sistem terintegrasi yang cepat, aman, dan responsif.",
        icon: devServiceIcon,
        variant: "blue",
    },
    {
        title: "Penataan & Desain Dokumen",
        description:
            "Merapikan format dan merancang visual dokumen seperti tugas, laporan, hingga presentasi agar tampil profesional.",
        icon: documentServiceIcon,
        variant: "green",
    },
    {
        title: "Animasi & Media Edukasi Berbasis AI",
        description:
            "Perancangan video animasi dan media interaktif untuk pengalaman visual yang memukau.",
        icon: animasiServiceIcon,
        variant: "brown",
    },
    {
        title: "Pembuatan Game",
        description:
            "Pengembangan game interaktif 2D/3D yang seru, edukatif, dan dirancang khusus sesuai target audiens.",
        icon: gameServiceIcon,
        variant: "purple",
    },
    {
        title: "Layanan Digital Lainnya?",
        description:
            "Butuh solusi di luar daftar ini? Sampaikan ide spesifikmu, dan kami akan merancangnya khusus untukmu!",
        icon: otherServiceIcon,
        variant: "yellow",
    },
];