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
  number: number; // jersey number, shown on the premium player card
  photo: string; // path to the player's photo, e.g. /players/alisson.jpg
  club?: string;
}

export interface DreamItem {
  id: string;
  label: string;
  done: boolean;
}

export interface Story {
  id: string;
  title: string;
  genre: "Komik" | "Cerpen" | "Dongeng";
  cover: string;
  synopsis: string;
  readingTime: string;
  /** "panels" renders full-width stacked images (Webtoon-style comic). "text" renders paragraphs. */
  format: "panels" | "text";
  /** For format "panels": image URLs, top to bottom. For format "text": paragraphs, in order. */
  content: string[];
}
