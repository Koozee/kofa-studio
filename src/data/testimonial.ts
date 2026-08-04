export interface Testimonial {
    name: string;
    role: string;
    message: string;
    avatar: string; // Inisial atau path gambar
    colSpan: string; // Class tailwind untuk bentangan kolom
    rowSpan: string; // Class tailwind untuk bentangan baris
    colorTheme: "blue" | "yellow" | "pink" | "green" | "purple" | "white";
}

export const TESTIMONIALS: Testimonial[] = [
    {
        name: "Andi Susanto",
        role: "Kepala Sekolah SD Mawar",
        message: "KoFa Studio mewujudkan impian kami membuat game edukasi. Siswa jadi tidak bosan belajar matematika. Sangat responsif dan profesional!",
        avatar: "AS",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-2",
        colorTheme: "blue",
    },
    {
        name: "Rina Maharani",
        role: "Owner 'EcoWear'",
        message: "Landing page buatan tim ini berhasil menaikkan penjualan produk fashion saya hingga 40%. Desainnya kekinian banget!",
        avatar: "RM",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-1",
        colorTheme: "yellow",
    },
    {
        name: "Budi Santoso",
        role: "Dosen Teknik Mesin",
        message: "Simulasi 3D yang dibuat untuk bahan ajar saya sangat detail dan interaktif. Mahasiswa lebih cepat paham.",
        avatar: "BS",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-2",
        colorTheme: "green",
    },
    {
        name: "Siti Aminah",
        role: "Ketua Sanggar Tari",
        message: "Animasi AI untuk pengenalan Tari Serimpi sangat disukai anak-anak. Visualnya ceria tapi pesannya tetap sampai.",
        avatar: "SA",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-1",
        colorTheme: "pink",
    },
    {
        name: "Fajar Wibowo",
        role: "Peneliti Lingkungan",
        message: "ECOVR benar-benar game changer. Visualisasi emisi gas rumah kaca di Meta Quest terasa sangat imersif.",
        avatar: "FW",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-1",
        colorTheme: "purple",
    },
    {
        name: "Dian Puspita",
        role: "Guru TK Bintang",
        message: "Aplikasi e-learning Kofa sungguh revolusioner. UI/UX nya ramah anak dan tidak membosankan!",
        avatar: "DP",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-1",
        colorTheme: "white",
    },
];
