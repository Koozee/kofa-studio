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
        message: "KoFa Studio mewujudkan impian kami membuat game edukasi. Siswa jadi tidak bosan belajar matematika. Sangat responsif dan profesional!",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-2",
        colorTheme: "blue",
    },
    {
        name: "Rina Maharani",
        message: "Landing page buatan tim ini berhasil menaikkan penjualan produk fashion saya hingga 40%. Desainnya kekinian banget!",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-1",
        colorTheme: "yellow",
    },
    {
        name: "Budi Santoso",
        message: "Simulasi 3D yang dibuat untuk bahan ajar saya sangat detail dan interaktif. Mahasiswa lebih cepat paham.",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-2",
        colorTheme: "green",
    },
    {
        name: "Siti Aminah",
        message: "Animasi AI untuk pengenalan Tari Serimpi sangat disukai anak-anak. Visualnya ceria tapi pesannya tetap sampai.",
        colSpan: "md:col-span-1",
        rowSpan: "row-span-1",
        colorTheme: "pink",
    },
    {
        name: "Fajar Wibowo",
        message: "ECOVR benar-benar game changer. Visualisasi emisi gas rumah kaca di Meta Quest terasa sangat imersif.",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-1",
        colorTheme: "purple",
    },
    {
        name: "Dian Puspita",
        message: "Aplikasi e-learning Kofa sungguh revolusioner. UI/UX nya ramah anak dan tidak membosankan!",
        colSpan: "md:col-span-2",
        rowSpan: "row-span-1",
        colorTheme: "white",
    },
];
