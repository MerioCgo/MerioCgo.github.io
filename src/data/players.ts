import { Player } from "@/types";

// Positions are percentages: x = across the field (0 left - 100 right),
// y = down the field (0 own goal - 100 opponent goal)
export const dreamFormation: Player[] = [
  { id: "gk", name: "Alisson", position: "GK", x: 50, y: 8 },
  { id: "rb", name: "Alexander-Arnold", position: "RB", x: 82, y: 25 },
  { id: "cb1", name: "Van Dijk", position: "CB", x: 62, y: 20 },
  { id: "cb2", name: "Rúben Dias", position: "CB", x: 38, y: 20 },
  { id: "lb", name: "Hakimi", position: "LB", x: 18, y: 25 },
  { id: "cm1", name: "Bellingham", position: "CM", x: 65, y: 45 },
  { id: "cdm", name: "Rodri", position: "CDM", x: 50, y: 38 },
  { id: "cm2", name: "De Bruyne", position: "CM", x: 35, y: 45 },
  { id: "rw", name: "Vinícius Jr.", position: "RW", x: 80, y: 70 },
  { id: "st", name: "Haaland", position: "ST", x: 50, y: 82 },
  { id: "lw", name: "Mbappé", position: "LW", x: 20, y: 70 },
];
