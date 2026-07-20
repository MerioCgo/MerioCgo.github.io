import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "p1",
    title: "Nocturne",
    description: "A generative music visualizer that paints light to sound in real time.",
    tags: ["Next.js", "WebAudio", "Canvas"],
    image: "https://picsum.photos/seed/proj1/700/500",
  },
  {
    id: "p2",
    title: "Wanderlog",
    description: "A minimalist travel journal app with offline-first storage and map memories.",
    tags: ["React Native", "SQLite", "Maps"],
    image: "https://picsum.photos/seed/proj2/700/500",
  },
  {
    id: "p3",
    title: "Formation",
    description: "A tactical football board for planning dream lineups and set pieces.",
    tags: ["TypeScript", "SVG", "Framer Motion"],
    image: "https://picsum.photos/seed/proj3/700/500",
  },
  {
    id: "p4",
    title: "Afterglow",
    description: "An AI-assisted photo editor tuned for soft, cinematic color grading.",
    tags: ["Python", "OpenCV", "ML"],
    image: "https://picsum.photos/seed/proj4/700/500",
  },
];
