// The footwear spotlight: each shoe photographed alone under a shaft of light (Seedream 4.5 on Higgsfield, unlimited
// mode), with the words that run beside it. Words describe what the shoe is made of; no performance claims.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => (id ? `${CDN}${id}_min.webp` : "");

export type SpotShoe = {
  slug: string;
  code: string;
  src: string;
  alt: string;
  /** the words written large beside the shoe, and a nudge for each (in em) so they sit ragged, not in a column */
  words: string[];
  offsets: number[];
};

export const SPOTLIGHT: SpotShoe[] = [
  {
    slug: "dune-runner",
    code: "001",
    src: hf("hf_20261212_190839_20eee7e8-9a9c-4afe-af03-5f3617092097"),
    alt: "The Dune Runner in sand suede and cream mesh on its cream wave midsole, under a shaft of light",
    words: ["Sand", "suede.", "Cool", "mesh.", "A dune", "along", "the sole."],
    offsets: [2.4, 0, 3.2, 0.6, 0, 4.1, 1.2],
  },
  { slug: "erg-mid", code: "002", src: "", alt: "The Erg Mid in olive nubuck and black ripstop, under a shaft of light", words: ["Olive", "nubuck.", "Deep", "lugs.", "Built", "for", "rock."], offsets: [1.6, 0, 3.4, 0.4, 0, 3.9, 1.1] },
  { slug: "medina-court", code: "003", src: "", alt: "The Medina Court in bone leather and sand suede, under a shaft of light", words: ["Bone", "leather.", "Sand", "suede.", "Stitched", "all", "round."], offsets: [2.1, 0, 3.6, 0.5, 0, 4.2, 1.4] },
];
