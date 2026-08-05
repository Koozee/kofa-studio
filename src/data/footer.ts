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
    {label: "+6289673457965", url: "https://wa.me/+6289673457965", icon: whatsappIcon},
    {label: "Coming Soon", url: "#", icon: youtubeIcon},
    {label: "Kofa Studio", url: "https://www.tiktok.com/@kofastudio", icon: tiktokIcon},
]