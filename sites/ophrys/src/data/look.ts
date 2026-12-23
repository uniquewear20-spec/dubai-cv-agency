/** One gown on the stage of the opening, and the living thing behind it. */
export interface Look {
  id: string; kind: 'wings' | 'bell' | 'bloom' | 'disc';
  wing: { src: [string, string]; w: number; h: number };
  gown: { src: [string, string]; depth: string; w: number; h: number; top: number; sink: number; foot: number[]; gain?: number };
  span: number; tall?: number; lift: number; hinge: number; deep: number;
  rest: number; curl: number; beat: [number, number]; gain: number; scale?: number; note?: string; tint?: [number, number, number]; tone: [number, number, number];
}

/** From this size on, the large pictures are used. The page fetches the first ones early by the same rule. */
export const LARGE = '(min-width: 700px) and (min-height: 700px)';
