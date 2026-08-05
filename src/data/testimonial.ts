export interface Testimonial {
    name: string;
    message: string;
    colSpan: string;
    rowSpan: string;
    colorTheme: "blue" | "yellow" | "pink" | "green" | "purple" | "white";
}

export const TESTIMONIALS: Testimonial[] = [
    {
        name: "Siti. M",
        message: "Kofa Studio membantu banget buat animasi berbasis AI untuk pengenalan tari serimpi. Visualnya bagus dan mudah dipahami oleh peserta didik.",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-2",
        colorTheme: "blue",
    },
    {
        name: "Gedang Goreng Team",
        message: "Landing page buatan tim ini berhasil membantu kami dalam kompetensi. Desainnya kekinian banget!",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-1",
        colorTheme: "yellow",
    },
    {
        name: "Nesya. F.P",
        message: "Simulasi 3D bangun ruang yang dibuat untuk bahan ajar saya sangat detail dan interaktif. Siswa lebih cepat paham.",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-2",
        colorTheme: "green",
    },
    {
        name: "Budi. P",
        message: "Perapian dokumen dan pembuatan presentasi skripsi disini memuaskan dan cepat selesai",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-1",
        colorTheme: "pink",
    },
    {
        name: "Arnelia D.",
        message: "ECOVR benar-benar game changer. Visualisasi emisi gas rumah kaca di Meta Quest terasa sangat imersif.",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-1",
        colorTheme: "purple",
    },
    {
        name: "Novita",
        message: "Aplikasi absensi berbasis QR untuk sekolah yang dibuat sangat berguna sekali. Mudah diakses dan tampilannya memuaskan!",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-1",
        colorTheme: "white",
    },
];
