import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────
// HERO — slide from sides on page load
// ─────────────────────────────────────────────
function animateHero() {
    const heroText = document.querySelector<HTMLElement>("#hero-text");
    const heroImg = document.querySelector<HTMLElement>("#hero-image");

    if (!heroText) return;

    const tl = gsap.timeline({ defaults: { ease: "power4.inOut", duration: 2 } });

    // Text block dari kiri, gambar dari kanan — bersamaan
    tl.from(heroText, { x: -80, opacity: 0 });
    if (heroImg) tl.from(heroImg, { x: 80, opacity: 0 }, "<"); // "<" = mulai bersamaan
}

// ─────────────────────────────────────────────
// GENERIC: fade-up on scroll for any selector
// ─────────────────────────────────────────────
function fadeUpOnScroll(selector: string, stagger = 0) {
    const els = gsap.utils.toArray<HTMLElement>(selector);
    if (!els.length) return;

    gsap.from(els, {
        scrollTrigger: {
            trigger: els[0],
            start: "top 88%",
            once: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.75,
        stagger,
        ease: "power2.out",
    });
}

// ─────────────────────────────────────────────
// PROJECT CARDS — slide in alternating sides
// ─────────────────────────────────────────────
function animateProjects() {
    const cards = gsap.utils.toArray<HTMLElement>(".project-card");
    cards.forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                once: true,
            },
            x: i % 2 === 0 ? -50 : 50,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            onComplete: () => gsap.set(card, { clearProps: "transform" }),
        });
    });
}

// ─────────────────────────────────────────────
// TESTIMONIAL CARDS — stagger scale-in
// ─────────────────────────────────────────────
function animateTestimonials() {
    const cards = gsap.utils.toArray<HTMLElement>(".testimonial-card");
    if (!cards.length) return;

    cards.forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
            },
            scale: 0.92,
            opacity: 0,
            duration: 0.55,
            delay: i * 0.07,
            ease: "back.out(1.4)",
        });
    });
}

// ─────────────────────────────────────────────
// NAVBAR — shrink on scroll
// ─────────────────────────────────────────────
function animateNavbar() {
    const navbar = document.querySelector<HTMLElement>("#navbar nav");
    if (!navbar) return;

    ScrollTrigger.create({
        start: "top -80",
        onUpdate: (self) => {
            if (self.scroll() > 80) {
                navbar.classList.add("py-3");
                navbar.classList.remove("py-5");
            } else {
                navbar.classList.add("py-5");
                navbar.classList.remove("py-3");
            }
        },
    });
}

// ─────────────────────────────────────────────
// SERVICES CARDS — slide from alternating sides
// ─────────────────────────────────────────────
function animateServices() {
    const cards = gsap.utils.toArray<HTMLElement>(".service-card");
    cards.forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                once: true,
            },
            x: i % 2 === 0 ? -60 : 60,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
        });
    });
}

// ─────────────────────────────────────────────
// ABOUT — fade up on scroll (React component)
// ─────────────────────────────────────────────
function animateAbout() {
    const targets = gsap.utils.toArray<HTMLElement>(
        "#about h1, #about h2, #about > div"
    );
    if (!targets.length) return;

    gsap.from(targets, {
        scrollTrigger: {
            trigger: "#about",
            start: "top 85%",
            once: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
    });
}

// ─────────────────────────────────────────────
// INIT — run directly (Astro modules run after DOM ready)
// ─────────────────────────────────────────────
animateHero();
animateAbout();
fadeUpOnScroll(".section-heading");
animateServices();
animateProjects();
animateTestimonials();
fadeUpOnScroll("#project-char");
fadeUpOnScroll("#footer-content");
animateNavbar();
