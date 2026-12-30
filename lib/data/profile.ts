import type { NavLink, SocialLink, ContactChannel } from "@/types";

export const profile = {
    name: "Azan Wasty",
    role: "Software Engineer / Data Scientist",
    University: "FAST NUCES",
    location: "Lahore, Pakistan",
    summary:
        "Third-year Data Science student and full-stack developer, building data pipelines, ML models and web products.",
    longBio:
        "I build full-stack products, data pipelines and ML models end to end. Most of my work centers on data, ML, management systems and community-driven apps. I try to build stuff that people and most importantly I'd like to use.",
};

export const navLinks: NavLink[] = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
    { label: "GitHub", href: "https://github.com/azan-wasty", icon: "github" },
    { label: "Email", href: "mailto:wastyazan@gmail.com", icon: "mail" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/azan-wasty-8b831a343?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/azansmh", icon: "instagram" },

];

export const contactChannels: ContactChannel[] = [
    {
        label: "Email",
        value: "wastyazan@gmail.com",
        href: "mailto:wastyazan@gmail.com",
    },
    {
        label: "GitHub",
        value: "github.com/azan-wasty",
        href: "https://github.com/azan-wasty",
    },
    {
        label: "Discord",
        value: "citrusmongus",
        href: "",
    },

];
