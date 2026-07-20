export interface GalleryItem {
  id: string;
  src: string;
  category: "AI Art" | "Photography" | "Editing" | "Sketches" | "Random";
  title: string;
  height: number; // relative height for masonry variety
}

export interface Memory {
  id: string;
  date: string;
  title: string;
  story: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  mood: string;
  weather: string;
  music: string;
  readingTime: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  cover: string;
}

export interface Player {
  id: string;
  name: string;
  position: string;
  x: number; // percentage across field
  y: number; // percentage down field
}

export interface DreamItem {
  id: string;
  label: string;
  done: boolean;
}
