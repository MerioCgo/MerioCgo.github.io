import { GalleryItem } from "@/types";

export const galleryItems: GalleryItem[] = [
  { id: "g1", src: "https://picsum.photos/seed/akira1/600/800", category: "AI Art", title: "Neon Drift", height: 420 },
  { id: "g2", src: "https://picsum.photos/seed/akira2/600/500", category: "Photography", title: "Quiet Street", height: 320 },
  { id: "g3", src: "https://picsum.photos/seed/akira3/600/750", category: "Sketches", title: "Study No.4", height: 380 },
  { id: "g4", src: "https://picsum.photos/seed/akira4/600/600", category: "Editing", title: "Double Exposure", height: 360 },
  { id: "g5", src: "https://picsum.photos/seed/akira5/600/900", category: "AI Art", title: "Glass City", height: 460 },
  { id: "g6", src: "https://picsum.photos/seed/akira6/600/650", category: "Random", title: "Unlabeled", height: 340 },
  { id: "g7", src: "https://picsum.photos/seed/akira7/600/550", category: "Photography", title: "Morning Fog", height: 300 },
  { id: "g8", src: "https://picsum.photos/seed/akira8/600/820", category: "Sketches", title: "Hands Study", height: 420 },
  { id: "g9", src: "https://picsum.photos/seed/akira9/600/700", category: "Editing", title: "Split Frame", height: 360 },
  { id: "g10", src: "https://picsum.photos/seed/akira10/600/780", category: "AI Art", title: "Dream Engine", height: 400 },
];

export const categories = ["All", "AI Art", "Photography", "Editing", "Sketches", "Random"] as const;
