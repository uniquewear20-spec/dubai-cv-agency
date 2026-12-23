// What MIRAGE OPTICS' frame pages add to the catalogue: measurements, who a frame suits, and the three views you can
// look at through its lenses. Invented for the concept.
import type { Shape } from "./mirage-optics";

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
export const VIEWS = [
  { id: "desert", name: "The desert", src: `${CDN}hf_20261126_205157_c7af2da2-4a14-47f8-8685-0b4528dc293d_min.webp`, tip: "Brown lifts the ridges out of the sand. Gradient keeps the sky dark and your map readable." },
  { id: "sea", name: "The sea", src: `${CDN}hf_20261130_022400_54af8f54-48a8-4f87-97ac-448f362aa500_min.webp`, tip: "Polarised lenses cut the glare off the water, so you see the bottom." },
  { id: "city", name: "The city", src: `${CDN}hf_20261126_160820_1670179e-fd25-48e1-984f-626ab1efb7aa_min.webp`, tip: "Grey keeps traffic lights and paintwork true to colour." },
] as const;

export const FIT: Record<Shape, { bridge: number; arm: number; high: number; weight: number; from: number; to: number; suits: string; story: string }> = {
  sarab: { bridge: 20, arm: 145, high: 44, weight: 38, from: 40, to: 268, suits: "Oval and long faces, and anyone who likes a frame to be noticed.", story: "The acetate is eight millimetres thick at the hinge. You feel it when you fold them." },
  dune: { bridge: 22, arm: 145, high: 46, weight: 26, from: 54, to: 246, suits: "Square jaws and strong brows: the circle softens both.", story: "The keyhole bridge rests on the sides of the nose, not the top, so it leaves no mark." },
  falcon: { bridge: 14, arm: 140, high: 47, weight: 24, from: 36, to: 268, suits: "Heart-shaped faces, wide at the brow and narrow at the chin.", story: "Two bars of titanium across the brow, and the lightest frame we make." },
  qamar: { bridge: 18, arm: 140, high: 42, weight: 29, from: 40, to: 282, suits: "Round faces: the lifted corners add the angle.", story: "Cut from a lighter sheet of tortoiseshell, so the light comes through the corners." },
  clip: { bridge: 0, arm: 0, high: 40, weight: 11, from: 42, to: 256, suits: "Most frames between 46 and 56 millimetres. We bend the clip to yours in the store.", story: "Flips up when you walk indoors, and folds flat into a shirt pocket." },
};
