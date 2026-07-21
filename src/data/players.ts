import { Player } from "@/types";

// Positions are percentages: x = across the field (0 left - 100 right),
// y = down the field (0 own goal - 100 opponent goal)
//
// `photo` paths point to /public/players/. Drop real photos there with the
// same filenames and they'll appear automatically — no code changes needed.
export const dreamFormation: Player[] = [
  { id: "gk", name: "Alisson", position: "GK", x: 50, y: 8, number: 1, photo: "/players/alisson.jpg", club: "Liverpool" },
  { id: "rb", name: "Alexander-Arnold", position: "RB", x: 82, y: 25, number: 66, photo: "/players/trent.jpg", club: "Real Madrid" },
  { id: "cb1", name: "Van Dijk", position: "CB", x: 62, y: 20, number: 4, photo: "/players/vandijk.jpg", club: "Liverpool" },
  { id: "cb2", name: "Rúben Dias", position: "CB", x: 38, y: 20, number: 3, photo: "/players/dias.jpg", club: "Man City" },
  { id: "lb", name: "Hakimi", position: "LB", x: 18, y: 25, number: 2, photo: "/players/hakimi.jpg", club: "PSG" },
  { id: "cm1", name: "Bellingham", position: "CM", x: 65, y: 45, number: 5, photo: "/players/bellingham.jpg", club: "Real Madrid" },
  { id: "cdm", name: "Rodri", position: "CDM", x: 50, y: 38, number: 16, photo: "/players/rodri.jpg", club: "Man City" },
  { id: "cm2", name: "De Bruyne", position: "CM", x: 35, y: 45, number: 17, photo: "/players/debruyne.jpg", club: "Napoli" },
  { id: "rw", name: "Vinícius Jr.", position: "RW", x: 80, y: 70, number: 7, photo: "/players/vinicius.jpg", club: "Real Madrid" },
  { id: "st", name: "Haaland", position: "ST", x: 50, y: 82, number: 9, photo: "/players/haaland.jpg", club: "Man City" },
  { id: "lw", name: "Mbappé", position: "LW", x: 20, y: 70, number: 10, photo: "/players/mbappe.jpg", club: "Real Madrid" },
];
