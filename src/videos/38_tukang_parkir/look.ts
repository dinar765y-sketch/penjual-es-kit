// v2 RESTAGE motion25: MOOD diturunkan 0.76-0.85 -> 0.40-0.48 (interior 0.28-0.34): malam pasar tetap, jauh lebih terang, vignette grade malam melemah.
// "Tukang Parkir yang Tahu Plat Motor Sebelum Datang": night-market neon —
// purple-navy night + pink/cyan neon + orange vest/whistle/cones. MOOD k: 0 day, 1 blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.warung, 'indoor'], [R.polisiantre, 'golden'], [R.hafalECU, 'indoor'], [R.motorbaru, 'golden']];
export const INTERIOR = {
  shots: ['karcisECU', 'warung', 'baksotumpah', 'hafalECU', 'sakti', 'daftarbaru'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.hookarah, 0.46], [F.hookpluit, 0.44], [F.karcisECU, 0.32], [F.jalankosong, 0.48],
  [F.motordatang, 0.46], [F.platECU, 0.42], [F.sobek, 0.44], [F.mundur, 0.46],
  [F.teriak, 0.42], [F.ibuberhenti, 0.42], [F.antre, 0.48], [F.dirigen, 0.44],
  [F.warung, 0.3], [F.baksotumpah, 0.28], [F.polisiantre, 0.48], [F.polisicatat, 0.46],
  [F.nahurutan, 0.44], [F.tiapmalam, 0.42], [F.hafalECU, 0.3], [F.sakti, 0.28],
  [F.motorbaru, 0.48], [F.paniklari, 0.46], [F.daftarbaru, 0.3], [F.akhirpluit, 0.42],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
