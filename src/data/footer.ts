import type { ImageMetadata } from "astro";
import whatsappIcon from "../assets/icons/whatsapp.svg";
import youtubeIcon from "../assets/icons/youtube.svg";
import tiktokIcon from "../assets/icons/tiktok.svg";


interface Footer {
    label: string,
    url: string,
    icon: ImageMetadata,
}

export const footerData: Footer[] = [
    {label: "+6289673457965", url: "https://wa.me/+6289673457965?text=Hai%20admin%20Kofa%20Studio%2C%20saya%20tertarik%20dengan%20layanan%20digital%20yang%20ditawarkan.%20Boleh%20minta%20info%20lebih%20lanjut%3F", icon: whatsappIcon},
    {label: "Coming Soon", url: "#", icon: youtubeIcon},
    {label: "Kofa Studio", url: "https://www.tiktok.com/@kofastudio", icon: tiktokIcon},
]