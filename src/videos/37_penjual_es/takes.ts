// Camera for "Penjual Es Keliling vs Freezer Tetangga": 22 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). RESTAGE v2 (motion terukur 19.3 -> target Bos 25,
// Timbangan 26.2): diagnosis per-shot MAD dari FINAL v1 — shot lari+track 25-29,
// shot statis/ECU 4.7-8.4. Engine note: push creep is capped (k<=1.2, push>=1.08 all
// saturate), so the real levers are arc sweep, fov dolly-zoom, crane, tighter size,
// settle and subject travel — all maxed here: EVERY shot arc 36-44deg (az start -/+18-22,
// ease lin = constant velocity, no dead ends), push 1.35, fov 47->38, crane 8-12,
// settle [0.12,0.5] (opens wider so key signs are whole, then pushes in), roll -1.5->1.5,
// track 2 on movers. Pull-back reveals REMOVED (freezerbesar/masukfreezer/kosongmelompong/
// antrehabis were slow+small). FS freezer shots tightened to MS, ECU MCU->CU, MCU->CU garuk.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  habis: [[0, 1.15, -0.55], 1.05],    // HABIS board + clock ECU on the cart (v2 tighter)
  label: [[0, 1.05, -0.55], 1.08],     // rainbow ice-lolly row + 2RB label ECU
  isi: [[0, 1.1, -0.6], 1.12],        // freezer shelves full of ice ECU
  stiker: [[0, 1.15, -0.55], 1.02],   // TITIPAN sticker on empty freezer ECU
  freezerIn: [[0.4, 1.05, -0.9], 0.62], // v2 stills: r0.78 framed freezer MS too wide, chars ~25% // interior freezer beside actor (framing includes it)
};
// shared v2 move: constant-velocity arc + fov zoom + settle push-in
const M = (arc: number, crane: number, extra: object = {}) =>
  ({push: 1.35, arc, crane, fov1: 38, ease: 'lin' as const, settle: [0.12, 0.5] as [number, number],
    roll: arc > 0 ? -1.5 : 1.5, roll1: arc > 0 ? 1.5 : -1.5, ...extra});
export const TAKES: Take[] = [
  {name: 'doronghook', why: 'HOOK sprint cart + kids chase; arc42 track2', keys: [K(R.doronghook, ['rudi', 'kid', 'paperboy'], 'MS', -21, 4, 47, M(42, 9, {track: 2, sy: -0.3}))]},
  {name: 'habisjam', why: 'ECU HABIS+clock9, kid crosses fg; arc44 CU', keys: [K(R.habisjam, 'prop:habis', 'CU', -22, 5, 47, M(44, 10, {ecu: true, sy: -0.18}))]},
  {name: 'kotakkosong', why: 'empty box overhead vs freezer; arc40', keys: [K(R.kotakkosong, ['rudi', 'kid'], 'MS', -20, 4, 47, M(40, 9, {sy: -0.3}))]},
  {name: 'freezerbesar', why: 'present freezer MS (no pull-back), door bursts, kids cross; arc42', keys: [K(R.freezerbesar, ['shopper2', 'prop:freezerIn'], 'MS', 21, 4, 47, M(-42, 10, {sy: -0.3}))]},
  {name: 'terikkejar', why: 'kids sprint after cart school gate; arc42 track2', keys: [K(R.terikkejar, ['rudi', 'kid', 'paperboy'], 'MS', 21, 5, 47, M(-42, 9, {track: 2, sy: -0.3}))]},
  {name: 'labelharga', why: 'ECU lolly row 2RB hand takes one; arc42 CU', keys: [K(R.labelharga, 'prop:label', 'CU', 21, 5, 47, M(-42, 10, {ecu: true, sy: -0.18}))]},
  {name: 'kelilingpasar', why: 'cart sprint through market FS (v1 MAD 26.6, keep size); arc38 track2', keys: [K(R.kelilingpasar, 'rudi', 'FS', -19, 4, 47, M(38, 8, {track: 2, sy: -0.3}))]},
  {name: 'antreular', why: 'handing ice, queue shuffles forward; arc42', keys: [K(R.antreular, ['rudi', 'kid'], 'MS', 21, 4, 47, M(-42, 9, {sy: -0.3}))]},
  {name: 'bukafreezer', why: 'freezer door thrown open MS, buyer sprints past; arc42', keys: [K(R.bukafreezer, ['shopper2', 'prop:freezerIn'], 'MS', -21, 4, 47, M(42, 10, {sy: -0.3}))]},
  {name: 'pembelpergi', why: 'buyers sprint out FS (v1 24.8); arc40 track2', keys: [K(R.pembelpergi, 'woman', 'FS', 20, 4, 47, M(-40, 9, {track: 2, sy: -0.3}))]},
  {name: 'bantingpintu', why: 'slam freezer door MS + kick, kid crosses fg; arc42', keys: [K(R.bantingpintu, ['shopper2', 'prop:freezerIn'], 'MS', -21, 4, 47, M(42, 10, {sy: -0.3}))]},
  {name: 'garukkepala', why: 'CU confused neighbour, 2 kids cross fg/bg; arc44 crane12', keys: [K(R.garukkepala, 'shopper2', 'CU', 22, 4, 47, M(-44, 12, {sy: -0.3}))]},
  {name: 'nahmalam', why: 'Nah night cart stacked boxes; arc38 track0 sx-0.3 (dissolve CROP guard)', keys: [K(R.nahmalam, 'rudi', 'MS', -19, 4, 47, M(38, 9, {track: 0, sy: -0.3, sx: -0.3, fov1: 39}))]},
  {name: 'masukfreezer', why: 'ice box into freezer MS (no pull-back); arc42', keys: [K(R.masukfreezer, ['rudi', 'prop:freezerIn'], 'MS', 21, 4, 47, M(-42, 10, {sy: -0.3}))]},
  {name: 'subuhambil', why: 'dawn box out overhead then sprint off MS; arc42 track2', keys: [K(R.subuhambil, ['rudi', 'prop:freezerIn'], 'MS', -21, 3, 47, M(42, 10, {track: 2, sy: -0.3}))]},
  {name: 'kabursubuh', why: 'sprinting away dawn FS (v1 29.4); arc38 track2', keys: [K(R.kabursubuh, 'rudi', 'FS', 19, 4, 47, M(-38, 8, {track: 2, sy: -0.3}))]},
  {name: 'isidia', why: 'ECU freezer full, hand takes one, vapour burst; arc42 CU', keys: [K(R.isidia, 'prop:isi', 'CU', -21, 5, 47, M(42, 10, {ecu: true, sy: -0.18}))]},
  {name: 'gratiscicip', why: 'neighbour tastes free ice MCU, kid crosses; arc44', keys: [K(R.gratiscicip, ['shopper2', 'rudi'], 'MCU', 22, 4, 47, M(-44, 11, {sy: -0.3}))]},
  {name: 'kosongmelompong', why: 'empty freezer shock MS (no pull-back) + kick; arc42', keys: [K(R.kosongmelompong, ['shopper2', 'prop:freezerIn'], 'MS', -21, 4, 47, M(42, 10, {sy: -0.3}))]},
  {name: 'stikertinggal', why: 'ECU TITIPAN sticker flapping, door swings open; arc24 CU (arc44/30 clipped sticker at ends, stills)', keys: [K(R.stikertinggal, 'prop:stiker', 'CU', 12, 5, 47, M(-24, 10, {ecu: true, sy: -0.18}))]},
  {name: 'antrehabis', why: 'neighbour queues bouncing MS (no pull-back); arc42', keys: [K(R.antrehabis, ['rudi', 'kid'], 'MS', -21, 4, 47, M(42, 9, {sy: -0.3}))]},
  {name: 'papanhabis', why: 'final HABIS board MCU irony; arc42', keys: [K(R.papanhabis, ['rudi', 'shopper2'], 'MCU', 21, 4, 47, M(-42, 10, {sy: -0.3}))]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.habisjam, R.kotakkosong, R.freezerbesar, R.terikkejar, R.labelharga, R.kelilingpasar, R.antreular, R.bukafreezer, R.pembelpergi, R.bantingpintu, R.garukkepala, R.nahmalam, R.masukfreezer, R.subuhambil, R.kabursubuh, R.isidia, R.gratiscicip, R.kosongmelompong, R.stikertinggal, R.antrehabis, R.papanhabis];
/** impact jolts on the slam / empty-freezer reveal / final board (no blur) */
export const KICKS: Kick[] = [
  {t: R.bantingpintu + 0.8, a: 1.6, z: 0.05},
  {t: R.kosongmelompong + 1.15, a: 1.3, z: 0.04},
  {t: R.papanhabis + 0.55, a: 1.0, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
