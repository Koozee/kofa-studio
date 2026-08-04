export interface Project {
    title: string;
    description: string;
    image: ImageMetadata;
}

import project1 from "../assets/images/projects/project1.webp";
import project2 from "../assets/images/projects/project2.webp";
import project3 from "../assets/images/projects/project3.webp";
import project4 from "../assets/images/projects/project4.webp";
import project5 from "../assets/images/projects/project5.webp";
import project6 from "../assets/images/projects/project6.webp";

export const PROJECTS: Project[] = [
    {
        title: "Beli Ga'Ya Landing Page",
        description:
            "Landing page interaktif untuk produk fesyen ramah lingkungan (eco-friendly). Dirancang khusus dengan antarmuka modern dan responsif untuk memaksimalkan konversi penjualan, ditenagai oleh HTML, TailwindCSS, dan pemrosesan data mulus via Ajax.",
        image: project1,
    },
    {
        title: "GeoBuild Adventure",
        description:
            "Game edukasi seru yang menyulap materi matematika geometri menjadi petualangan interaktif untuk anak-anak. Dibangun dengan ReactJS serta memanfaatkan kecerdasan buatan (Gemini & Banana) untuk menghasilkan aset visual yang memikat.",
        image: project2,
    },
    {
        title: "Simulasi Bangun Ruang 3D",
        description:
            "Hadirkan bentuk geometri ke dunia nyata! Platform 3D ini memungkinkan siswa memutar dan mengeksplorasi bangun ruang secara realistis untuk eksplorasi mendalam. Dibangun menggunakan performa tinggi dari ReactJS dan Three.js.",
        image: project3,
    },
    {
        title: "Simas Darul Falah",
        description:
            "Sistem absensi digital cerdas berbasis pemindaian QR Code yang sangat praktis. Sepenuhnya terintegrasi otomatis dengan database real-time Spreadsheet melalui keandalan AppScript dan antarmuka responsif ReactJS.",
        image: project4,
    },
    {
        title: "Animasi AI Tari Serimpi",
        description:
            "Menghidupkan kembali budaya nusantara melalui teknologi masa depan. Animasi 2D interaktif ini diproduksi menggunakan kecerdasan buatan (AI) untuk menghasilkan visual yang dinamis, penuh warna, dan ramah anak.",
        image: project5,
    },
    {
        title: "ECOVR Zero Emission",
        description:
            "Masuk ke dimensi simulasi lingkungan dengan Virtual Reality! Platform imersif ini memberikan visualisasi nyata mengenai dampak emisi gas rumah kaca. Dikembangkan profesional menggunakan Unity Engine untuk Meta Quest 3.",
        image: project6,
    },
];