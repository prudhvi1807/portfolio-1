
import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Financial Pandit",
    description: "A comprehensive financial consultancy platform offering expert investment planning, insurance advice, and wealth management services.",
    tags: ["Next.js", "Tailwind CSS", "Financial Tech", "SEO Optimized"],
    imageUrl: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070&auto=format&fit=crop",
    link: "https://www.financialpandit.com"
  },
  {
    id: 2,
    title: "EcoSphere AI",
    description: "A full-stack SaaS platform for tracking carbon footprints using advanced ML models.",
    tags: ["React", "TypeScript", "Node.js", "Gemini API"],
    imageUrl: "https://picsum.photos/800/600?random=1",
    link: "#"
  },
  {
    id: 3,
    title: "Luxe Estate",
    description: "Premium real estate marketplace with immersive 3D walkthroughs and seamless filtering.",
    tags: ["Next.js", "Three.js", "Tailwind"],
    imageUrl: "https://picsum.photos/800/600?random=2",
    link: "#"
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Full-Stack Development",
    description: "Building scalable, high-performance web applications from concept to production deployment.",
    icon: "code"
  },
  {
    id: 2,
    title: "UI/UX Engineering",
    description: "Crafting premium user interfaces with a focus on micro-interactions and accessibility.",
    icon: "design"
  },
  {
    id: 3,
    title: "SaaS Architecture",
    description: "Designing robust backend structures and API integrations for modern digital businesses.",
    icon: "cloud"
  }
];
