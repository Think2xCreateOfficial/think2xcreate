import { Phone } from "lucide-react";

export const navbarContent = {
    navLinks: [
        { id: 1, label: "Home", href: "/" },
        { 
          id: 2, 
          label: "Services", 
          href: "#services",
          subLinks: [
            { id: 21, label: "Website Development", href: "/services/website-development" },
            { id: 22, label: "Meta Ads Management", href: "/services/meta-ads-management" },
            { id: 23, label: "Social Media Management", href: "/services/social-media-management" },
            { id: 24, label: "Photo & Video Editing", href: "/services/photo-video-editing" }
          ]
        },
        { id: 3, label: "Our Work", href: "/our-work" },
    ],
    ctaButton: {
        text: "Contact Us",
        icon: Phone,
        href: "/contact"
    },
    logo: {
        text: "T2XC",
        fullText: "Think2xCreate",
        highlight: "2x",
        subtitle: "",
        href: "/",
        image: "/image.webp"
    },
};