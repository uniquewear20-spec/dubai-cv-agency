// VILLA ÉCLAT: a fictional beachfront villa on the Dubai coast, built by Zenith Dubai as a concept
// website. Nothing here is a real property, listing, price or client. The pictures are generated
// (prompts in image-prompts/VILLA-ECLAT.md); a key left empty shows a quiet placeholder.

export type ImgKey =
  | "day" | "night" | "approach" | "door" | "hall" | "up" | "living" | "golden" | "dining" | "kitchen"
  | "reveal" | "orbit"
  | "bar" | "bar2" | "suite" | "bath" | "spa" | "poolDay" | "poolDusk" | "roof" | "aerial" | "cinema"
  | "brass" | "oak" | "marble" | "pull" | "guest" | "library" | "gym" | "wine";

/** Higgsfield stills. Grid cells are written "crop:<url>#W,H,x,y,w,h" (one cell of a 2x2 grid). */
export const IMG: Record<ImgKey, string> = {
  day: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_141600_73d0920d-47ee-4d84-9bc3-cef72e01efe2.png",
  night: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152619_13467498-628f-4e2c-8309-cb809df8124e.png",
  approach: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_142250_7fedd1bc-e4db-47b0-be37-9f6998c784ee.png",
  door: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_142309_16ddccfc-6772-48bd-b21c-e41be34f52a1.png",
  hall: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_142922_3274a0e2-af39-4965-b7f0-59821a1f2cfc.png",
  up: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_142944_ddd5cbdd-8322-4853-adde-7574e4673f14.png",
  living: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_143636_2556c607-e0b5-4078-aa46-4f9a3c189c5c.png",
  golden: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152625_a9e94580-f064-407b-833a-9f78a60c3ddc.png",
  dining: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_143650_5f91da9b-e88f-4642-ae0c-3f72d39e2ced.png",
  kitchen: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_144305_bfb5eb5d-2506-4d5f-9986-b3c04e7ee3ec.png",
  // The film's first frame (the aerial reveal), shown until the canvas has it.
  reveal: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/e3cfe365-fa14-412e-a461-09d0e45fd13d.jpg",
  // the approach's first frame, under the film until the canvas draws
  orbit: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/5d858fe9-880f-4dc7-8570-50e4ab62e545.jpg",
  bar: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_145001_50a83ab7-38d1-4c7b-957f-55f2776f5af4.png",
  bar2: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_145138_27a79bbf-620d-43b1-86ce-7c5419dec0c8.png",
  suite: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_154703_7fef0b9f-b902-4b56-918b-85602391ba4b.png",
  bath: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_145626_b6423671-b2fd-43ab-bae8-eb409165e07b.png",
  spa: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_145803_b0ce6ca4-deef-4869-85f0-d7b6ae742aad.png",
  poolDay: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_150253_454651ae-fa42-484f-a965-98c4af2e7775.png",
  poolDusk: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152629_620e4182-de3d-41ef-b3f6-0728dfaf6b0e.png",
  roof: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_150836_6364f1bf-2e08-4643-bbb5-b66d21516073.png",
  aerial: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_150913_b9ee2fc8-77a4-4d43-a449-407100944248.png",
  cinema: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_151455_bd985c1f-f5f1-4b90-9c77-bbbe945916d7.png",
  brass: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_151608_2af8a55d-3647-487d-98cd-54059099add8.png#2048,2048,26,26,983,983",
  oak: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_151608_2af8a55d-3647-487d-98cd-54059099add8.png#2048,2048,1039,26,983,983",
  marble: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_151608_2af8a55d-3647-487d-98cd-54059099add8.png#2048,2048,26,1038,984,984",
  pull: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_151608_2af8a55d-3647-487d-98cd-54059099add8.png#2048,2048,1039,1038,983,984",
  guest: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152231_d9bf25f0-8a0b-4077-a62f-ccf8e9ea8d40.png#2720,1536,4,4,1340,750",
  library: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152231_d9bf25f0-8a0b-4077-a62f-ccf8e9ea8d40.png#2720,1536,1377,4,1339,750",
  gym: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152231_d9bf25f0-8a0b-4077-a62f-ccf8e9ea8d40.png#2720,1536,4,783,1340,749",
  wine: "crop:https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_152231_d9bf25f0-8a0b-4077-a62f-ccf8e9ea8d40.png#2720,1536,1377,783,1339,749",
};

const UP = "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const webp = (ids: string[]) => ids.map((id) => `${UP}${id}.webp`);
/**
 * A shot stored as frame sheets: `n` frames of fw x fh px, laid out cols x rows per sheet. `proxy`:
 * every second frame, small and soft, all in one sheet that loads first; it stands in for any frame
 * not yet loaded and gives the zoom blur its soft layers.
 */
export type Seq = { sheets: string[]; cols: number; rows: number; n: number; fw: number; fh: number; proxy?: { url: string; cols: number; fw: number; fh: number } };
const pxWide = (id: string) => ({ url: `${UP}${id}.webp`, cols: 6, fw: 384, fh: 216 });
const pxTall = (id: string) => ({ url: `${UP}${id}.webp`, cols: 8, fw: 152, fh: 270 });
/**
 * One real camera move (a Kling clip) as frame sheets for wide and for tall screens.
 * `warp`: where each frame falls along the move's share of the scroll (0 to 1), measured from the
 * clip's optical flow, so the camera keeps an even pace instead of lurching with the clip's own
 * accelerations, and its speed carries straight across the join into the next room.
 * `track`: on screens narrower than the frame, where to look (frame index, share of the width).
 */
export type Clip = { desk: Seq; phone: Seq; warp?: number[]; track?: [number, number][]; skip?: [number, number] };

// ── The film: one camera, ten chapters, no cut ─────────────────────────────────────────────────
// Each move is a generated clip drawn frame by frame from sheets of stills: frames 1600 px wide in
// sheets of 3 x 3 (the drone at 1916 px in sheets of 2 x 3) and, for phones, the same frames as
// 608 x 1080 portrait crops in sheets of 4 x 2. Moves meet on a shared frame: every joining clip
// was generated from the last frame of the move before it and the first frame of the move after.
const wide = (ids: string[], n: number, proxy: string): Seq => ({ sheets: webp(ids), cols: 3, rows: 3, n, fw: 1600, fh: 900, proxy: pxWide(proxy) });
const tall = (ids: string[], n: number, proxy: string): Seq => ({ sheets: webp(ids), cols: 4, rows: 2, n, fw: 608, fh: 1080, proxy: pxTall(proxy) });
export const CLIPS = {
  // I. The approach: the drone comes round the villa high over the palms and lands on the frame the
  // reveal starts from. Generated as an orbit leaving that frame; its clean arc plays here in reverse.
  orb: {
    desk: wide(["d540d85d-8d79-4038-8aa0-934a2a9d994d", "6fad43e9-4755-4dcd-a5aa-ca6a94d47475", "ef9a7e56-2b44-441f-877b-73a448adb1f0", "9e05f6a9-f7db-4097-8d0e-5fd449177493", "397ad300-8a48-4e77-b930-2bb644deda8a", "74fe2289-8cfb-46b8-bb4c-7fffb50626c1"], 48, "9132ae27-bd95-4dc3-8548-4817d418cbdd"),
    phone: tall(["19f0a2a9-16e3-4be4-9baa-a32ffc896cc6", "ab1bf939-892d-44bc-80dc-e3650218739d", "4331902b-cc6c-49ad-8911-e6038171ec81", "7824f4fa-d5ff-459c-985e-f1afc8e0c757", "d166b73b-221f-4f98-862c-e945690ee664", "d12fc149-481f-4351-9526-25557b1a9509"], 48, "2e18873d-a023-4831-9f54-bf7403b02cff"),
  },
  // The reveal: from high over the palms down to the edge of the pool.
  rev: {
    desk: wide(["0985c40d-0e23-4886-9460-1f20d0c20c8b", "02f9e58b-be3e-4857-91f9-bd6d7b63b81a", "9941606e-ee7c-42ab-97f0-5ab58ed35ac5", "2a59064b-c195-41bb-ad10-4c15911dde75", "a952d92a-fdc2-470f-82d8-f2dc7288b096", "44862680-c7a5-4653-8ff6-6d77a49919fc", "4d8f58c9-b41a-48f1-a6fe-717145e27551", "c4bd930a-c5da-4160-bcb9-610101510f43"], 72, "e9ab50dc-6c01-4849-83b2-c5701a72dad4"),
    phone: tall(["00635fe3-9788-4fdf-9964-f1c9c2bf88c5", "33876bf2-025d-49b0-a706-1fb84525b795", "e1221566-c4d6-451b-a685-cc1f5f7d69f9", "4e0ecca0-0e84-4b95-b0ea-dbb0d96164c6", "26be58b4-5ff9-4105-a8da-7b856144dde3", "9c191cbb-f1b1-43ea-b3b9-8b8bcd20b6e7", "66b6d8d5-4aeb-40fd-8d31-2fc58d373ddf", "2a7cf7be-17ee-48e8-a96e-17911cb86a45", "db382cfd-0b1f-4f65-906a-cdc098d8d218"], 72, "bb83104a-a1e2-4d39-9d8c-1fca45912423"),
    warp: [0.0,0.0123,0.0246,0.0369,0.0554,0.0678,0.0803,0.0928,0.1053,0.1179,0.1366,0.1491,0.1618,0.1748,0.188,0.2015,0.2152,0.236,0.2499,0.2637,0.2773,0.2908,0.3042,0.3242,0.3375,0.351,0.3647,0.3785,0.3925,0.4067,0.4284,0.4431,0.458,0.4732,0.4888,0.5051,0.5313,0.5503,0.5709,0.5933,0.6174,0.6431,0.6835,0.7104,0.7364,0.7605,0.7824,0.8019,0.8189,0.8406,0.853,0.8641,0.8741,0.8833,0.8919,0.9039,0.9113,0.9184,0.9253,0.9319,0.9384,0.9448,0.9539,0.9597,0.9652,0.9704,0.9751,0.9796,0.9864,0.9909,0.9955,1.0],
  },
  // II. The architecture: the drone climbs and circles the house (every third frame at full size).
  drone: {
    desk: { sheets: webp(["9d8518ce-0976-40e3-b977-83cb7b748db1", "05e67805-4d76-4dbc-bc8d-82523ba13284", "9e277294-d9ac-42ac-8172-acde2b7af727", "982f7c12-f261-46a2-b7fd-3463e73f0d22", "d50d334b-cb9b-4738-a192-d7664fd63bdd", "c78e86b8-1551-47e5-9aec-019ffe9114f0", "b772b391-3c2d-4889-bced-d36d636a1674"]), cols: 2, rows: 3, n: 41, fw: 1916, fh: 1080, proxy: pxWide("be90ec67-0246-4d4a-aa85-dd8f9a1db4ef") },
    phone: { sheets: webp(["18e9ad72-0256-4b22-8c02-2276998c883e", "48c4fc01-6b14-4ffe-bf6c-7a4354905b91", "242c60aa-db2d-40d7-86cc-d749f17106de"]), cols: 4, rows: 2, n: 21, fw: 608, fh: 1080, proxy: pxTall("eed74d22-ab49-4f36-95c4-de8a57f46f44") },
    warp: [0.0,0.0087,0.0175,0.0277,0.0398,0.0537,0.0693,0.0864,0.1049,0.1247,0.1454,0.1667,0.1885,0.2107,0.2336,0.2573,0.2818,0.3071,0.3332,0.36,0.3876,0.4159,0.445,0.4748,0.5054,0.5364,0.568,0.5997,0.6316,0.6636,0.6956,0.7275,0.7592,0.7907,0.8217,0.8522,0.8824,0.9121,0.9416,0.9708,1.0],
  },
  // III. The arrival: down from the terrace corner to the forecourt, facing the colonnade. On wide
  // screens the forecourt frames close in on the colonnade, so the beach behind the house stays out.
  arr: {
    desk: wide(["c1ef9011-c807-42a5-ac11-98d283faa392", "0bfa9f25-42c6-40d4-ac0d-bc056bcb6ffe", "7bc41ab8-e056-4699-85be-17686d9be87a", "787b6bdc-512d-446d-b6d7-1feee0200168", "facde7a4-2a1b-4bee-bbde-fade55248e17", "3c156bc6-df63-4716-a506-944036402964", "1e4dd7b0-2c6c-43f0-89e6-65b13ef89b65", "9afe6255-1e65-45aa-8dc6-909a3b7f9219"], 64, "5b817288-bcf1-49f6-86cc-2b9ab874cc01"),
    phone: tall(["03a76a9f-d710-485b-b238-88741da0c896", "6b67c330-b5c0-43d6-95b0-28726158e15f", "1fdac747-edd8-4b78-af6e-ac715d654e7e", "98b2df3a-fff5-47ae-bdfe-63b2a17842bf", "2060b43f-9e3e-4a87-b0f0-5f89a461b552", "0c2ac45e-a3af-4db9-9e57-d4d231662a0b", "59748afb-f8a6-4079-bd48-7edf0a88de0c", "8d126e17-849c-4b98-aaf9-7c9386a60406"], 64, "5bad6f56-332a-41cf-9eb8-de7415359308"),
    // The model could not find a camera path between these two views and dissolves for about a
    // second (frames 18 to 32): that stretch passes in a twentieth of the move and is never rested on.
    skip: [18, 32],
    warp: [0.0,0.0106,0.0224,0.0355,0.0499,0.0658,0.0831,0.1018,0.1217,0.1428,0.1651,0.2005,0.2259,0.2527,0.281,0.311,0.3424,0.3749,0.4084,0.4134,0.4185,0.4236,0.4286,0.4336,0.4386,0.4436,0.4485,0.4534,0.4583,0.4631,0.4678,0.4724,0.4789,0.5074,0.5346,0.5609,0.5865,0.6114,0.6358,0.6599,0.6834,0.7064,0.7287,0.7503,0.7707,0.7901,0.8086,0.8259,0.8424,0.8579,0.8727,0.8866,0.8998,0.918,0.9288,0.9387,0.9473,0.9549,0.9624,0.97,0.9775,0.985,0.9926,1.0],
  },
  // III. On foot between the columns to the open bronze door.
  app: {
    desk: wide(["39d74850-93f2-499b-a90c-6cd7ea9320c5", "4bee5cea-5527-4a30-b51a-3b7a9e6cb72e", "614fc690-8f5f-4f83-8a86-298e2cfc3f0f", "bfec039c-e612-4839-8ec0-66f144fe78c1", "65c2606b-47f7-46a1-9a43-a4ca2c7f6033", "f40e1e57-8dc2-4009-bf47-4344176fedb6", "c025b521-ffbf-4d04-a6a0-88c7d8695895", "98f9b895-1a3d-44cc-bdcb-20b01fca2221"], 64, "54458205-6070-4840-96ae-666d0ce43ee2"),
    phone: tall(["4b664535-fb3c-42e6-8959-1db076a223b5", "c2774895-c05b-4a90-9fc4-20024f51509f", "25189066-d54d-4435-a3aa-fd95d6b907b1", "72069910-360a-4092-8c85-69b11f9c146a", "0610a1f8-739e-40ff-8289-1cb66632d872", "f910b268-b45f-4a6c-8de7-db7e518f7eb1", "e9895c0a-6f92-4049-9de7-b8e6bcc3cc2f", "11ccd558-91b3-4d79-8a1f-b0f14f52e56b"], 64, "d899e568-cd04-4e3a-b83a-115108810d2f"),
    warp: [0.0,0.0077,0.0157,0.024,0.0329,0.0422,0.0519,0.0621,0.0727,0.0838,0.0952,0.1132,0.1259,0.1392,0.1532,0.1679,0.1832,0.1991,0.2154,0.232,0.2489,0.2659,0.2831,0.3005,0.3181,0.336,0.3544,0.3732,0.3923,0.4118,0.4316,0.4517,0.4823,0.503,0.5238,0.5448,0.5658,0.5868,0.6078,0.6289,0.6499,0.671,0.692,0.7128,0.7334,0.7536,0.7733,0.7924,0.8109,0.8288,0.8462,0.8631,0.8795,0.9032,0.9181,0.9323,0.9454,0.9573,0.9677,0.9765,0.9836,0.9892,0.9946,1.0],
  },
  // IV. Through the bronze door into the hall.
  door: {
    desk: wide(["b4157272-b128-423e-b36d-af118625091a", "2492addf-9713-4a9e-8758-2392ac7a18f1", "7c6a18f9-a2d3-4047-bbb2-c63942c94cf9", "8d7d0ff7-add8-4f00-bd56-116b84e5563d", "ec0dd00a-2739-4fc4-9b29-60579f1ecf24", "47b5932d-799e-44cd-90e7-c542e8356dd7", "d4d7161c-567e-4651-ad27-d0573aec313c"], 61, "0b5a9643-bc2c-4e71-886f-53485dc06628"),
    phone: tall(["ee2894de-9484-4a82-ba2e-48c29e3d92ac", "28f088f5-f424-463f-92c6-2efd08e2ae33", "68707c13-e61e-4191-b00e-800105da788f", "2808292c-6124-4af6-9119-d5eb7831e966", "fea10ec3-7c1b-4914-93f1-acf0fe8c3abf", "6d33a9e9-3e24-414a-9180-268cea323910", "d37de7e3-850b-4b7e-89b9-321081905fc0", "9901045f-e8e2-4bba-a30c-e00c4596b006"], 61, "40f486b7-ff1e-40f5-9579-23f32ed01510"),
    warp: [0.0,0.0057,0.0114,0.0171,0.0228,0.0285,0.0346,0.0418,0.0503,0.06,0.0708,0.0827,0.0958,0.1102,0.1261,0.1438,0.1637,0.1862,0.2114,0.2393,0.2695,0.3017,0.3351,0.3688,0.4023,0.4348,0.466,0.4956,0.5237,0.5505,0.5762,0.601,0.6252,0.6488,0.6719,0.6945,0.7165,0.738,0.7588,0.7791,0.7987,0.8175,0.8356,0.8527,0.8687,0.8834,0.8967,0.9088,0.9196,0.9294,0.9382,0.9461,0.9534,0.9599,0.9658,0.9715,0.9772,0.9829,0.9886,0.9943,1.0],
  },
  // IV–V. Across the hall, under the stair, into the salon.
  hs: {
    desk: wide(["a4268352-bd7d-47c0-a2a1-fc3a7f74c381", "2c8db5aa-8f0f-4905-af03-3425e483f78a", "b48d71a2-1a59-484e-a62b-0301b7a17fe2", "95986f33-a9f9-4a76-81f4-8399f3fa246e", "2d4b5258-7db2-456c-9740-b37d7eda64cc", "f0916117-56c6-4505-b1f4-2d9103a906e9", "a08ffbb6-c858-4789-bbce-5cf46eeb1fb2"], 61, "fe271846-089b-4cb7-b87a-a9b074aa5a73"),
    phone: tall(["1e12d0ce-2b18-4fb7-9bed-5e3cf401034c", "5ef7cd91-ec93-4a5b-bbb7-1e8ac07a0530", "9fbbe9e4-0070-4cbe-bd50-0288b9f6eb1f", "c3b174db-51ce-4911-afd5-a15182eec64d", "0834d518-aca7-460b-97c9-611ec09f6f53", "60811ff2-7e2f-4bfc-be5d-a6fb81a3646e", "db2655fc-e889-4bc1-a8ad-fc1437249b53", "6ff4b4b9-3aa2-43ec-a454-a0b4161670e0"], 61, "c0229fb3-b978-4332-afd9-bc0bf572894a"),
    warp: [0.0,0.0058,0.0116,0.0174,0.0234,0.0303,0.0382,0.0469,0.0566,0.0671,0.0786,0.0911,0.1045,0.1189,0.1343,0.1508,0.1684,0.1871,0.2068,0.2276,0.2494,0.2723,0.2962,0.3212,0.3473,0.3743,0.4021,0.4303,0.4584,0.4859,0.5122,0.5369,0.5598,0.5807,0.5996,0.6168,0.6329,0.6484,0.6641,0.6805,0.6981,0.7169,0.7368,0.7575,0.7784,0.7991,0.819,0.8379,0.8556,0.872,0.8874,0.9018,0.9154,0.9283,0.9406,0.9523,0.9632,0.9735,0.983,0.9918,1.0],
    // Under the stair the camera turns right into the salon; a tall screen follows the arch.
    track: [[0, 0.5], [18, 0.5], [20, 0.56], [24, 0.66], [28, 0.76], [30, 0.8], [34, 0.8], [36, 0.76], [38, 0.66], [40, 0.58], [42, 0.52], [44, 0.5], [60, 0.5]],
  },
  // V–VI. Through the bronze arch to the dining room.
  sd: {
    desk: wide(["9f3ef9e8-e2a6-4555-9a90-492b4b0f2226", "99b20e69-11ad-41ab-bae6-40adb98da12d", "3e7a6d20-2108-4e22-bc98-0597fa853a56", "8217952a-ccc5-46b6-875c-da624b7edde3", "e5f169f1-cbdc-45f6-824e-493baf853974", "c1f5751e-a880-4e49-a809-50115877449b", "d02a8408-7db2-40f4-bdd7-0e550c7c4eb7"], 61, "1991fffe-dd6f-431b-ad72-8ff3d65b3a84"),
    phone: tall(["edebf2d9-c80a-423a-8025-408f333d9bc6", "de15fcd1-b18c-4eab-9d18-1ee41464461b", "8fe6c4ce-a0a1-4502-be12-76c41bacd2c1", "7c75f1fc-29d2-4757-ac69-998be78e27d3", "05bb7c49-6cd3-4476-a3f4-a384a7bfbb42", "3dfeefad-29b2-4b26-8120-9f1973e8e41e", "00377519-049a-4ecc-b5b3-7a0761da8f45", "599c3f71-cc9b-4e45-a234-0f932ac0f18d"], 61, "04bde03a-9ecc-47b4-b401-fb76278d7a92"),
    warp: [0.0,0.0056,0.0113,0.0169,0.0225,0.0284,0.0352,0.043,0.0519,0.0618,0.0726,0.0845,0.0972,0.1109,0.1255,0.141,0.1574,0.1745,0.1925,0.2112,0.2307,0.2509,0.2719,0.2937,0.3163,0.3398,0.3641,0.3894,0.4156,0.4426,0.4705,0.4992,0.5287,0.5591,0.5902,0.6218,0.6537,0.6854,0.7165,0.7465,0.7749,0.8013,0.8257,0.8478,0.8676,0.8852,0.9005,0.9137,0.9249,0.9344,0.9424,0.9491,0.9549,0.9605,0.9662,0.9718,0.9775,0.9831,0.9887,0.9944,1.0],
  },
  // VI–VII. Past the table, through the far arch into the kitchen.
  dk: {
    desk: wide(["b30155f6-b6d8-4069-a1da-1e38f60b4ae8", "e679f0fe-9478-4e42-862a-a4895738efd4", "cc40703c-a9fe-48eb-b521-0776c4b5c722", "43192342-c639-443f-8bfa-de5a71b19444", "c73f7249-a410-47b4-ab92-97169020b243", "3061149e-3e9c-43fb-b225-1d921ff65dcb", "bdfe6888-1949-4305-8cf7-fcd0163876b2", "2445857b-9b55-47a0-bee7-99be9a598591"], 65, "fa31740a-7815-4cb4-b7a2-9de63e5fc146"),
    phone: tall(["7a4e27e6-d802-4d80-aa0a-7d6f010785be", "eed22061-74e0-4c25-acaa-a0bd36247edd", "f63e9004-b490-4848-a96f-620c281e33bb", "5862cf45-e775-4d3e-9054-fb60202f5108", "f566c238-374f-46d4-b5ce-25840f467dae", "66541d52-5c7d-4355-842c-ddb70a71a2c3", "ba39bdc0-5ad3-491b-8f93-5334f89d89b0", "2d931ccc-0904-4e5c-afae-c0f42154c103", "3afec112-c898-43d3-b9d0-294754ab96ff"], 65, "27a2e9d8-a492-4e6d-b969-e990fe548566"),
    warp: [0.0,0.0094,0.0192,0.0296,0.0406,0.0522,0.0644,0.0774,0.091,0.1053,0.1204,0.1363,0.1529,0.1704,0.1887,0.2078,0.2274,0.2476,0.2683,0.2894,0.3108,0.3325,0.3544,0.3764,0.3985,0.4206,0.4427,0.4647,0.4868,0.5088,0.5307,0.5525,0.5739,0.6051,0.625,0.6441,0.6625,0.6802,0.6975,0.7144,0.7313,0.7481,0.7651,0.7821,0.799,0.8158,0.8321,0.8478,0.8628,0.877,0.8904,0.9031,0.9149,0.9259,0.9361,0.9454,0.9538,0.9612,0.9677,0.9732,0.9786,0.9839,0.9893,0.9946,1.0],
    track: [[0,0.5],[10,0.46],[20,0.4],[28,0.42],[37,0.5],[64,0.5]],
  },
  // VII. The kitchen.
  kit: {
    desk: wide(["1f33e745-94de-43a7-b292-723d38695e3c", "b6c22c4d-3603-4540-8331-3a62249003e7", "a0d2720c-7092-4a17-87f8-94a396773bbc", "1e313e05-354d-4309-9e5c-d2f43cbb1cc5"], 31, "b08b19b9-3b8d-4bfa-9855-0fd68262b0be"),
    phone: tall(["09c08f18-e113-42c3-87e4-af9db035e1de", "c6b051de-e758-4094-9044-ca13682a8855", "fbeb9612-68ee-41d2-b710-e086d4842815", "ff1664e5-ab25-4bc4-bae2-6fb10fa0c89f"], 31, "316d8578-1991-4ed7-ad6e-046a08ab7480"),
    warp: [0.0,0.0116,0.0233,0.036,0.0502,0.066,0.0834,0.1027,0.1243,0.1482,0.1745,0.203,0.2334,0.2654,0.2984,0.3317,0.3654,0.3995,0.4343,0.4704,0.5086,0.5494,0.5931,0.6394,0.6877,0.7373,0.7875,0.8382,0.89,0.9438,1.0],
  },
  // VIII. Out of the kitchen to the bar: a slow push along the counter, opening on a dissolve from
  // the kitchen's last frame (the dissolve is drawn into the frames).
  bar: {
    desk: wide(["215e1ca4-3d60-496f-9d9e-d492f83c7f87", "ab82c7ce-8931-409b-80b4-0bb0a280c409", "350a6c13-da92-4165-8bb3-879a7d16daed", "cf29fda5-8567-4762-86b8-0d3420f31513", "1db83822-e5eb-46eb-8ee7-14685f11d08e", "5e098429-25db-4b1c-a60a-c21c6b24e5da"], 48, "d891d789-e166-4c49-9777-0d2f0bf4bd69"),
    phone: tall(["1d5c9b44-e684-4214-b9e7-b40ab1c96728", "a2bcd118-de89-4efd-a68a-4d48c5b88427", "3aa12cdf-957c-4c27-be2d-f2df1c63583e", "fefdf6de-70a1-4c72-b69d-49572ee702ce", "db3afb9d-6bde-4767-af8f-c0eeb7512e0e", "e58d89c1-644e-4fa9-a35e-61611f3457de"], 48, "04e1f978-856e-4210-afb2-c75076640684"),
  },
  // IX. Up to a suite: green marble behind the bed and doors to the garden terrace.
  suite: {
    desk: wide(["a726ab0a-f126-4ae4-8419-cef21fb3ece2", "53fb8763-e8de-4436-bcd9-64dcf2af6839", "84b78882-9a68-4c25-adf9-d6d13e312f8a", "8090dc6e-b733-42fa-8669-237770c98a31", "8c40e0b1-010f-4ac2-8e21-22f62715f066", "b2aed70c-4d6c-4931-95ce-0b788df6680e"], 48, "a4b9f3c4-95a7-47b6-8ca4-ed6fa5a8e41b"),
    phone: tall(["b16aceaf-ac3c-43a3-8bd1-bf5e094015a1", "c7a3cbf2-7617-4d83-93bf-4efcdb07b5af", "ee8f1de6-758c-4652-9c4a-cf477ecac9ac", "29bd64cb-aa9a-49a8-bc9e-5ad6e6e39580", "b2406b08-4053-40c6-add2-ab6780353b32", "3d2047b1-94af-4368-a5df-8a53133182da"], 48, "202d7002-7f8f-430d-a298-63e2fd0b3fbc"),
  },
  // X. The pool: out of the suite onto the terrace, then a slow glide along the water toward the sea.
  pool: {
    desk: wide(["4dbc60fd-08a6-42df-88d9-f96a5867c38b", "75edef0b-f49d-4438-93d6-70ddcb643c8c", "da4ddfe2-7709-478a-b693-abe0702772ab", "dc5c72e3-fb2c-4eac-9f47-4fae618e053b", "1f8bcf55-5a31-4566-b6c2-449c0f98d11d", "a2b64940-d9b3-4b3d-ad44-5a7ab96ebdf9"], 48, "5a0ddd09-5e1a-49e5-9958-d7a532a48634"),
    phone: tall(["f9b75788-6cc8-4f1b-b3d2-d0e9769b4098", "77183263-e5ef-43c9-85d7-bd0a8580f720", "6f69ec66-fd8d-4d40-97ca-561a33df295d", "42a98b67-abc6-4a57-9384-dc12ac961942", "e022f255-de00-4c20-a2aa-c4434545d434", "3586d06d-16df-4f86-958a-cd9ad07a1d66"], 48, "22b01554-e66f-4c5d-9f5f-17e5db56c964"),
  },
  // The close: from the pool to the façade by afternoon; as the scroll goes on the camera draws
  // back and the light falls to blue hour (the day and night pictures crossfade in the frames).
  fin: {
    desk: wide(["bbe494bc-92be-4543-811a-8454b76f0303", "3530eca6-ea29-4789-9519-158e48eb3329", "d8bef1e5-1f7f-45a6-a4fc-7cbdcc1f06ea", "ef3e5e56-2845-4d3b-8d3a-ee2a2bce798a", "823c8daf-137a-422f-85bb-877aad64dd8b", "ec300655-73e9-4151-8c4e-44450f8e0eb6"], 48, "6d785530-5232-43c7-a03d-5a37171ad454"),
    phone: tall(["60b62826-60cb-41ff-9f62-dfa27c2d170f", "beee517e-96a5-42dc-b80e-c0882a0ac640", "d72d681a-6ed6-4b35-b683-16e345c28c16", "77fb257c-51a1-4e9a-b626-90cf5a140cb8", "d412256e-cc0f-4798-98c1-8df0ca244ed9", "aafd49f0-482b-4b5d-9efe-ff80213796fd"], 48, "c85c4238-f889-439e-a5c3-af94cc8ad1dd"),
  },
} satisfies Record<string, Clip>;
export type ClipKey = keyof typeof CLIPS;

/** The film in order. `len` in film units (one unit = 0.95 of a screen of scrolling), in proportion
 *  to how far each move travels on screen, so the camera keeps one pace from the sky to the kitchen. */
export type Scene = { clip: ClipKey; len: number };
/** The films: the whole flight through the house as one video (16:9 for screens, 9:16 for phones),
 *  and three short loops cut from it for the sections. Muted, no sound track. */
export const FILM = {
  desk: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/66261436-0489-427b-ae58-6551340cf423.mp4",
  phone: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/bfbaf606-4681-4285-b6d5-18964c08ac71.mp4",
  rooms: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/c6078cf4-3196-40e6-8d0b-6d954de7b766.mp4",
  terrace: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/f9796720-c309-400f-9467-09fdea882b97.mp4",
  dusk: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/4d468037-f5be-4d6f-91ae-d7418b14a60c.mp4",
  poolDusk: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/fa972b31-a288-40b6-a632-c36de0be3e5a.mp4",
  spa: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/dfa0a0de-90c6-4174-b66e-b865f3608ca2.mp4",
  coast: "https://d2ol7oe51mr4n9.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/9f339c8b-9703-4186-8c0a-b4d041f69631.mp4",
};

export const OPENING: Scene[] = [
  { clip: "orb", len: 2.0 },
  { clip: "rev", len: 1.9 },
  { clip: "drone", len: 1.7 },
  { clip: "arr", len: 1.5 },
  { clip: "app", len: 1.3 },
  { clip: "door", len: 1.6 },
  { clip: "hs", len: 1.9 },
  { clip: "sd", len: 1.7 },
  { clip: "dk", len: 1.6 },
  { clip: "kit", len: 1.0 },
  { clip: "bar", len: 1.6 },
  { clip: "suite", len: 2.4 },
  { clip: "pool", len: 1.8 },
  { clip: "fin", len: 2.0 },
];

/** The ten chapters. Each starts at share `u` of a scene; `place` is where its title stands over
 *  the picture on a wide screen (on a phone every title sits low, over the shade). */
export type Place = "low-left" | "low-right" | "low-centre" | "mid-left" | "mid-right" | "top-left";
export type Chapter = { n: string; name: string; line: string; scene: ClipKey; u: number; place: Place };
export const CHAPTERS: Chapter[] = [
  { n: "I", name: "The Reveal", line: "A private residence on the Dubai coast.", scene: "orb", u: 0, place: "low-left" },
  { n: "II", name: "The Architecture", line: "Three white floors drawn in curves, on columns fluted like a temple's.", scene: "drone", u: 0.02, place: "top-left" },
  { n: "III", name: "The Arrival", line: "Across the limestone forecourt, through the colonnade.", scene: "arr", u: 0.1, place: "low-left" },
  { n: "IV", name: "The Grand Entrance", line: "A bronze door five metres tall, a stair that turns once under a rain of glass.", scene: "door", u: 0.3, place: "mid-left" },
  { n: "V", name: "The Salon", line: "Two steps down, so the sea sits at eye level from the sofas.", scene: "hs", u: 0.62, place: "low-right" },
  { n: "VI", name: "The Dining Room", line: "A table for fourteen, under four hundred glass rods.", scene: "sd", u: 0.55, place: "mid-right" },
  { n: "VII", name: "The Kitchen", line: "Green marble, a brass edge, and the sea at the sink.", scene: "dk", u: 0.58, place: "low-left" },
  { n: "VIII", name: "After Dark", line: "Black lacquer, brass and mirror, for the late hours.", scene: "bar", u: 0.3, place: "low-left" },
  { n: "IX", name: "The Suites", line: "Green marble behind the bed, and doors to a terrace of its own.", scene: "suite", u: 0.12, place: "mid-left" },
  { n: "X", name: "The Pool", line: "Twenty-five metres of water, level with the sea.", scene: "pool", u: 0.3, place: "low-right" },
];

// ── The residence, in figures (a fictional villa) ──────────────────────────────────────────────
export const FIGURES: { n: string; unit?: string; label: string }[] = [
  { n: "2,150", unit: "m²", label: "built across four levels" },
  { n: "3,400", unit: "m²", label: "of private beachfront plot" },
  { n: "80", unit: "m", label: "of sand to the water" },
  { n: "6", label: "suites, each with a terrace" },
  { n: "25", unit: "m", label: "infinity pool along the beach" },
  { n: "8", label: "seats in the private cinema" },
];

// ── Floor plans: each room is a rounded rectangle on a 1000 × 640 drawing ──────────────────────
export type Room = { id: string; name: string; m2: number; box: [number, number, number, number, number]; img?: ImgKey; note: string };
export const LEVELS: { id: string; name: string; rooms: Room[] }[] = [
  { id: "lower", name: "Lower ground", rooms: [
    { id: "spa", name: "Spa pool", m2: 210, box: [70, 90, 520, 200, 90], img: "spa", note: "A 20 m pool under a plaster vault, lit by six round skylights." },
    { id: "hammam", name: "Hammam", m2: 38, box: [620, 90, 150, 200, 70], note: "Steam, a heated marble bench and a cold plunge." },
    { id: "gym", name: "Gym", m2: 72, box: [800, 90, 130, 200, 18], img: "gym", note: "A wall of glass onto the sunken garden." },
    { id: "cinema", name: "Cinema", m2: 64, box: [70, 330, 300, 220, 18], img: "cinema", note: "Eight reclining velvet seats." },
    { id: "wine", name: "Wine room", m2: 26, box: [400, 330, 170, 220, 18], img: "wine", note: "Glass walls and bronze racks." },
    { id: "service", name: "Service and staff", m2: 140, box: [600, 330, 330, 220, 18], note: "Staff quarters, laundry and plant." },
  ] },
  { id: "ground", name: "Ground", rooms: [
    { id: "terrace", name: "Pool terrace", m2: 420, box: [60, 40, 880, 120, 60], img: "poolDay", note: "Travertine, loungers and the 25 m infinity pool." },
    { id: "salon", name: "Salon", m2: 140, box: [560, 190, 380, 230, 110], img: "living", note: "Sunk two steps below the terrace, with a green marble fireplace." },
    { id: "hall", name: "Entrance hall", m2: 90, box: [400, 250, 140, 300, 70], img: "hall", note: "Double height, with the curved stair and the glass-rod chandelier." },
    { id: "dining", name: "Dining room", m2: 75, box: [190, 190, 190, 200, 24], img: "dining", note: "Seats fourteen." },
    { id: "kitchen", name: "Kitchen", m2: 60, box: [60, 190, 110, 360, 24], img: "kitchen", note: "Fluted oak and green marble, with a scullery behind." },
    { id: "bar", name: "Bar", m2: 34, box: [190, 410, 190, 140, 24], img: "bar", note: "Black lacquer and brass." },
    { id: "library", name: "Library", m2: 40, box: [560, 440, 380, 110, 24], img: "library", note: "Fluted oak shelves and a rolling brass ladder." },
  ] },
  { id: "first", name: "First", rooms: [
    { id: "principal", name: "Principal suite", m2: 190, box: [520, 60, 420, 300, 110], img: "suite", note: "Bedroom, two dressing rooms and a private terrace." },
    { id: "bath", name: "Principal bath", m2: 48, box: [520, 380, 200, 170, 24], img: "bath", note: "The travertine bath at the window." },
    { id: "s2", name: "Suite two", m2: 64, box: [60, 60, 200, 230, 24], img: "guest", note: "Sea view and a balcony." },
    { id: "s3", name: "Suite three", m2: 64, box: [280, 60, 200, 230, 24], note: "Sea view and a balcony." },
    { id: "s4", name: "Suite four", m2: 58, box: [60, 320, 200, 230, 24], note: "Garden view." },
    { id: "lounge", name: "Family lounge", m2: 52, box: [280, 320, 200, 230, 24], note: "Opens onto the stair gallery." },
    { id: "terrace1", name: "Terrace", m2: 70, box: [740, 380, 200, 170, 60], note: "Shaded by the floor above." },
  ] },
  { id: "roof", name: "Roof", rooms: [
    { id: "roofdeck", name: "Roof terrace", m2: 260, box: [60, 60, 600, 490, 140], img: "roof", note: "A long sofa, a fire pit and olive trees, facing the sunset." },
    { id: "sky", name: "Sky lounge", m2: 55, box: [690, 60, 250, 260, 90], note: "Glass on three sides, with a bar." },
    { id: "kitchen2", name: "Summer kitchen", m2: 24, box: [690, 350, 250, 200, 24], note: "A grill and a cold room." },
  ] },
];

/** The rooms index (contact sheet). */
export const SHEET: { img: ImgKey; name: string }[] = [
  { img: "hall", name: "Entrance hall" }, { img: "living", name: "Salon" }, { img: "golden", name: "Salon at five" },
  { img: "dining", name: "Dining room" }, { img: "kitchen", name: "Kitchen" }, { img: "bar", name: "Bar" }, { img: "bar2", name: "Bar, from the lounge" },
  { img: "cinema", name: "Cinema" }, { img: "suite", name: "Principal suite" }, { img: "bath", name: "Principal bath" },
  { img: "guest", name: "Suite two" }, { img: "library", name: "Library" }, { img: "spa", name: "Spa pool" },
  { img: "gym", name: "Gym" }, { img: "wine", name: "Wine room" }, { img: "roof", name: "Roof terrace" },
  { img: "poolDay", name: "Pool terrace" }, { img: "aerial", name: "From the air" },
];

/** The four materials, close up. */
export const MATERIALS: { img: ImgKey; name: string; line: string }[] = [
  { img: "marble", name: "Green marble", line: "Book-matched slabs for the kitchen island and the salon fireplace, every edge bound in brass." },
  { img: "oak", name: "Fluted oak", line: "Ribbed oak on the kitchen and library walls, crossed by a brass rail at the hand." },
  { img: "brass", name: "Brass in terrazzo", line: "The house's sunburst, inlaid in the terrazzo of the entrance hall." },
  { img: "pull", name: "Cast bronze", line: "The five-metre front door and every pull in the house, cast and left to darken." },
];

export const PAIRS: { id: string; name: string; a: ImgKey; b: ImgKey; aName: string; bName: string }[] = [
  { id: "facade", name: "The façade", a: "day", b: "night", aName: "Afternoon", bName: "Blue hour" },
  { id: "terrace", name: "The pool terrace", a: "poolDay", b: "poolDusk", aName: "Noon", bName: "Dusk" },
];
