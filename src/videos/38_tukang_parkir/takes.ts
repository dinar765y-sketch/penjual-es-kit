// Camera for "Tukang Parkir yang Tahu Plat Motor Sebelum Datang": 24 shots, every join a
// ~6-frame cross-dissolve. MOTION TARGET 25 (Bos update): camera NEVER still — every shot
// v2: push 1.32/1.38 ECU, orbit 36deg (arc 46deg) DUA ayunan per shot (key3 balik), pull 0.78, whip di 4 join, kick di 6 beat.
// Subjects 50-85% of frame height (FS/MCU; MS still f50 hero ~90% + set invisible, restaged), 5 ECU proof inserts also push+orbit.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
export const PROPS: Props = {
  pluit: [[0.38, 1.05, -0.4], 0.66],     // giant orange whistle + ticket roll
  karcis: [[0, 1.08, -0.55], 0.88],      // giant ticket 4713 insert
  plat: [[0, 0.98, -0.42], 0.92],        // giant plate B 4713 XY insert
  karcis7777: [[0.42, 1.0, -0.45], 0.62],// police ticket 7777
  buku: [[0, 1.05, -0.55], 0.92],        // memorised-plate book insert
};
type Cfg = [string, string | string[], 'FS' | 'MCU' | 'ECU', number, boolean?];
const ORDER: Cfg[] = [
  ['hookarah', 'teman', 'FS', 1.32], ['hookpluit', ['teman', 'prop:pluit'], 'MCU', 1.38],
  ['karcisECU', 'prop:karcis', 'MCU', 1.38], ['jalankosong', 'teman', 'FS', 1.32],
  ['motordatang', ['teman', 'rudi'], 'FS', 1.32, true], ['platECU', 'prop:plat', 'MCU', 1.38],
  ['sobek', ['teman', 'rudi'], 'FS', 1.32], ['mundur', ['teman', 'youngman'], 'FS', 1.32, true],
  ['teriak', 'teman', 'FS', 1.32], ['ibuberhenti', 'shopper', 'FS', 1.32],
  ['antre', ['teman', 'rudi', 'pelanggan'], 'FS', 1.32, true], ['dirigen', 'teman', 'FS', 1.32],
  ['warung', ['teman', 'man'], 'FS', 1.32], ['baksotumpah', 'man', 'FS', 1.32],
  ['polisiantre', ['teman', 'cop'], 'FS', 1.32, true], ['polisicatat', ['cop', 'prop:karcis7777'], 'MCU', 1.38],
  ['nahurutan', ['teman', 'youngman'], 'FS', 1.32], ['tiapmalam', 'teman', 'FS', 1.32],
  ['hafalECU', 'prop:buku', 'MCU', 1.38], ['sakti', 'teman', 'FS', 1.32],
  ['motorbaru', ['teman', 'pelanggan'], 'FS', 1.32, true], ['paniklari', 'teman', 'FS', 1.32, true],
  ['daftarbaru', 'prop:buku', 'MCU', 1.38], ['akhirpluit', 'teman', 'FS', 1.32],
];
const starts = ORDER.map(([n]) => R[n]);
// Camera grammar workflow Timbangan (03_CAMERA_GRAMMAR): push-in 53% / pull-back
// reveal 22% / tilt 13% / pan-arc 12%; move every ~2.2s lasting ~1.3s, ease peak
// ~40% (engine arc move uses ease 'ref', peak 42%), hold creeps (push != 1 always),
// no linear/hard stop, moves land on narration words (key2 at 52% = verb beat).
// 24 shots classified: push 13 (54%), pull 5 (21%), tilt 3 (12%), arc 3 (12%).
const PULL = new Set(['jalankosong', 'antre', 'nahurutan', 'tiapmalam', 'akhirpluit']);
const TILT: Record<string, [number, number]> = {motordatang: [18, 0], baksotumpah: [0, 20], motorbaru: [20, 1]};
const ARC = new Set(['teriak', 'dirigen', 'paniklari']);
export const TAKES: Take[] = ORDER.map(([name, sub, size, push, track], i) => {
  const t0 = starts[i], t1 = i + 1 < starts.length ? starts[i + 1] : END_REAL;
  const ecu = size === 'MCU' && (Array.isArray(sub) ? sub.some((x) => x.startsWith('prop:')) : sub.startsWith('prop:'));
  const kind = PULL.has(name) ? 'pull' : TILT[name] ? 'tilt' : ARC.has(name) ? 'arc' : 'push';
  const p1 = kind === 'pull' ? 0.78 : push;
  const az = kind === 'arc' ? 23 : 18;
  const [el1, el2] = TILT[name] ?? [7, 2];
  const extra = {...(track ? {track: 2} : {}), ...(ecu ? {ecu: true} : {})};
  const D = t1 - t0;
  return {name, why: `motion25v2 ${kind}: push ${p1} + orbit ${az * 2}deg x2 ayunan${track ? ' + track' : ''}`, keys: [
    K(t0, sub, size, -az, el1, 44, {push: p1, sy: -0.12, ease: 'io', settle: [0.06, 0.35], ...extra}),
    K(t0 + D * 0.45, sub, size, az, el2, 39, {move: 'arc', lead: 0.22, dur: 0.72, push: p1, sy: -0.12, ease: 'io', ...extra}),
    K(t0 + D * 0.88, sub, size, -az * 0.65, el1, 41, {move: 'arc', lead: 0.18, dur: 0.55, push: p1, sy: -0.12, ease: 'io', ...extra}),
  ]};
});
export const DISSOLVES = starts.slice(1);
export const KICKS: Kick[] = [{t: R.sobek + 0.35, a: 10, z: 0.04}, {t: R.teriak + 0.3, a: 10, z: 0.04}, {t: R.dirigen + 0.4, a: 9, z: 0.035}, {t: R.baksotumpah + 0.4, a: 11, z: 0.045}, {t: R.motorbaru + 0.3, a: 11, z: 0.045}, {t: R.akhirpluit + 0.35, a: 10, z: 0.04}];
export const WHIPS: Whip[] = [{t: R.motordatang, s: 1}, {t: R.antre, s: -1}, {t: R.paniklari, s: 1}, {t: R.akhirpluit, s: -1}]; // whip antar shot perjalanan/klimaks
export const FLASHES: Flash[] = [{t: R.nahurutan, a: 0.55}]; // reveal flash on "Nah,"
