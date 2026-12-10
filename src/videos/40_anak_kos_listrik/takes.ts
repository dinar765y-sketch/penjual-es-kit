// Camera for "Token Kos Habis Tiap Dua Hari": 25 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). RESTAGE v2 (measured motion 20.7 -> target 25):
// key1 arc is SMALL (+-8) so the key2 orbit move really travels az -14 -> +18
// (v1 key1 arc ate the swing: move only travelled ~14 deg). Every shot now has
// a key2 orbit (v1: 7 single-key shots = weakest motion), dur 0.55-0.65,
// crane +-10, fov dolly-zoom 44->39, settle push at cuts. ECU inserts CU
// (closer, evidence bigger), group shots CU + tighter cast spacing in stage,
// solo FS loosened (push 1.03) per Bos framing note. No whip/blur, DOF off.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  meteran: [[0, 1.35, -0.7], 0.78],   // shared meter ECU (0.00 / 0.85)
  nasi: [[0, 1.0, -0.55], 0.8],       // steaming rice cooker insert
  kabel: [[0, 1.5, -0.7], 0.85],      // dangling orange cable insert
  struk: [[-0.1, 1.2, -0.6], 0.8],    // token receipt 20.000 insert
  tiga: [[0, 1.0, -0.6], 0.95],       // three rice cookers insert
  buku: [[-0.1, 1.15, -0.6], 0.98],   // ledger LISTRIK EKSTRA insert
};
export const TAKES: Take[] = [
  {name: 'kamarPadam', why: 'HOOK: sprinting dark room, torch, flickering lamp', keys: [
    K(R.kamarPadam, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.kamarPadam, R.ecuNol, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
  {name: 'ecuNol', why: 'INSERT meter 0.00 LED blinking', keys: [
    K(R.ecuNol, 'prop:meteran', 'CU', 22, 13, 44, {push: 1.08, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.ecuNol, R.siapaSedot, 0.5), 'prop:meteran', 'CU', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: -9, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'siapaSedot', why: 'magnifier sweeping meter digits 12.40', keys: [
    K(R.siapaSedot, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05}),
    K(mid(R.siapaSedot, R.mengakuLampu, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05})]},
  {name: 'mengakuLampu', why: 'three kids bouncing, lamps held high', keys: [
    K(R.mengakuLampu, ['youngman', 'pelanggan', 'man'], 'MS', 22, 13, 44, {push: 1.06, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.3}),
    K(mid(R.mengakuLampu, R.tanggaSenter, 0.5), ['man', 'pelanggan', 'youngman'], 'MS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.06, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.3})]},
  {name: 'tanggaSenter', why: 'charging up stairs, torch beam sweeping', keys: [
    K(R.tanggaSenter, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.tanggaSenter, R.kabelParkir, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
  {name: 'kabelParkir', why: 'crouch-crawl along cable, motorbike passing', keys: [
    K(R.kabelParkir, 'youngwoman', 'FS', 22, 13, 44, {push: 1.01, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.05}),
    K(mid(R.kabelParkir, R.dapurRice, 0.5), 'youngwoman', 'FS', -18, 4, 39, {move: 'dolly', lead: 0.35, dur: 0.65, push: 1.01, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05})]},
  {name: 'dapurRice', why: 'heaving cooker lid, steam exploding, recoil', keys: [
    K(R.dapurRice, 'youngwoman', 'FS', -22, 4, 44, {push: 0.98, arc: 8, crane: 9, fov1: 39, settle: [0.06, 0.4], sy: -0.05, track: 4}),
    K(mid(R.dapurRice, R.ecuNasi, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 0.98, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 4})]},
  {name: 'ecuNasi', why: 'INSERT steaming rice, paddle stirring', keys: [
    K(R.ecuNasi, 'prop:nasi', 'CU', 22, 13, 44, {push: 1.08, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.ecuNasi, R.atapLari, 0.5), 'prop:nasi', 'CU', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: -9, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'atapLari', why: 'sprinting rooftop between billowing laundry', keys: [
    K(R.atapLari, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.atapLari, R.kabelAtap, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
  {name: 'kabelAtap', why: 'INSERT orange cable dangling off roof, laundry fg', keys: [
    K(R.kabelAtap, 'prop:kabel', 'CU', 22, 13, 44, {push: 1.08, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.kabelAtap, R.lariJalan, 0.5), 'prop:kabel', 'CU', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: -9, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'lariJalan', why: 'sprinting to token stall, traffic passing', keys: [
    K(R.lariJalan, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.lariJalan, R.beliToken, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
  {name: 'beliToken', why: 'buying token, seller hawks giant card', keys: [
    K(R.beliToken, ['youngwoman', 'ratna'], 'MS', 22, 13, 44, {push: 1.06, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.3}),
    K(mid(R.beliToken, R.ecuStruk, 0.5), ['ratna', 'youngwoman'], 'MS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.06, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.3})]},
  {name: 'ecuStruk', why: 'INSERT token receipt 20.000 moving', keys: [
    K(R.ecuStruk, 'prop:struk', 'MS', -22, 4, 44, {push: 1.08, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.ecuStruk, R.lompatKasur, 0.5), 'prop:struk', 'CU', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: 9, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'lompatKasur', why: 'leaping off bed, blanket flying', keys: [
    K(R.lompatKasur, 'youngwoman', 'FS', 22, 13, 44, {push: 1.01, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.lompatKasur, R.ecuTit, 0.5), 'youngwoman', 'FS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
  {name: 'ecuTit', why: 'INSERT meter 0.85 blinking red', keys: [
    K(R.ecuTit, 'prop:meteran', 'CU', -22, 4, 44, {push: 1.08, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.ecuTit, R.bukaKamar, 0.5), 'prop:meteran', 'CU', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: 9, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'bukaKamar', why: 'Nah: bursting in, culprit caught with cooker', keys: [
    K(R.bukaKamar, ['youngwoman', 'man'], 'MS', 22, 13, 44, {push: 1.02, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.3, track: 4}),
    K(mid(R.bukaKamar, R.tigaCooker, 0.5), ['man', 'youngwoman'], 'MS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.02, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.3, track: 4})]},
  {name: 'tigaCooker', why: 'INSERT three rice cookers steaming', keys: [
    K(R.tigaCooker, 'prop:tiga', 'MCU', -22, 4, 44, {push: 1.08, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.tigaCooker, R.adukMie, 0.5), 'prop:tiga', 'MCU', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: 9, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'adukMie', why: 'stirring giant noodle pot full amplitude', keys: [
    K(R.adukMie, 'man', 'FS', 22, 13, 44, {push: 0.98, arc: -8, crane: -9, fov1: 39, settle: [0.06, 0.4], sy: -0.05}),
    K(mid(R.adukMie, R.mandiHangat, 0.5), 'man', 'FS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 0.98, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05})]},
  {name: 'mandiHangat', why: 'scooping steaming water, splashing', keys: [
    K(R.mandiHangat, 'man', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05}),
    K(mid(R.mandiHangat, R.ibuDatang, 0.5), 'man', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05})]},
  {name: 'ibuDatang', why: 'ibu kos strides in with giant ledger', keys: [
    K(R.ibuDatang, 'grandma', 'FS', 22, 13, 44, {push: 1.01, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.ibuDatang, R.ecuBuku, 0.5), 'grandma', 'FS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
  {name: 'ecuBuku', why: 'INSERT ledger LISTRIK EKSTRA thumped', keys: [
    K(R.ecuBuku, 'prop:buku', 'CU', -22, 4, 44, {push: 1.08, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.18, ecu: true}),
    K(mid(R.ecuBuku, R.dapurAwet, 0.5), 'prop:buku', 'CU', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.55, push: 1.08, arc: 9, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.18, ecu: true})]},
  {name: 'dapurAwet', why: 'one cooker left, whole kos cheering', keys: [
    K(R.dapurAwet, ['youngwoman', 'youngman', 'pelanggan'], 'MS', 22, 13, 44, {push: 1.06, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.3}),
    K(mid(R.dapurAwet, R.tidurNyenyak, 0.5), ['pelanggan', 'youngman', 'youngwoman'], 'MS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.06, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.3})]},
  {name: 'tidurNyenyak', why: 'bouncing onto bed, blanket floating', keys: [
    K(R.tidurNyenyak, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05}),
    K(mid(R.tidurNyenyak, R.dengarTit, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05})]},
  {name: 'dengarTit', why: 'eating, then all bounce up at tit-tit', keys: [
    K(R.dengarTit, ['youngman', 'pelanggan', 'youngwoman'], 'MS', 22, 13, 44, {push: 1.06, arc: -8, crane: -9, fov1: 39, settle: [0.1, 0.4], sy: -0.3}),
    K(mid(R.dengarTit, R.akhirLari, 0.5), ['youngwoman', 'pelanggan', 'youngman'], 'MS', -18, 4, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.06, arc: -7, crane: 9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.3})]},
  {name: 'akhirLari', why: 'outcome: whole kos sprinting to the meter', keys: [
    K(R.akhirLari, 'youngwoman', 'FS', -22, 4, 44, {push: 1.01, arc: 8, crane: 9, fov1: 39, settle: [0.1, 0.4], sy: -0.05, track: 5}),
    K(mid(R.akhirLari, R.akhirLari + 2.26, 0.5), 'youngwoman', 'FS', 18, 13, 39, {move: 'arc', lead: 0.35, dur: 0.65, push: 1.01, arc: 7, crane: -9, fov1: 44, settle: [0.07, 0.35], smooth: 3, sy: -0.05, track: 5})]},
];

/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.ecuNol, R.siapaSedot, R.mengakuLampu, R.tanggaSenter, R.kabelParkir, R.dapurRice, R.ecuNasi, R.atapLari, R.kabelAtap, R.lariJalan, R.beliToken, R.ecuStruk, R.lompatKasur, R.ecuTit, R.bukaKamar, R.tigaCooker, R.adukMie, R.mandiHangat, R.ibuDatang, R.ecuBuku, R.dapurAwet, R.tidurNyenyak, R.dengarTit, R.akhirLari];
export const KICKS: Kick[] = [
  {t: R.dapurRice + 0.55, a: 1.4, z: 0.045}, {t: R.lompatKasur + 0.15, a: 1.4, z: 0.045},
  {t: R.ecuTit, a: 1.2, z: 0.04}, {t: R.bukaKamar, a: 1.6, z: 0.05},
  {t: R.tigaCooker, a: 1.8, z: 0.06}, {t: R.mandiHangat + 0.7, a: 1.1, z: 0.035},
  {t: R.ecuBuku, a: 1.2, z: 0.04}, {t: R.dengarTit + 0.87, a: 1.5, z: 0.05},
  {t: R.akhirLari + 0.1, a: 1.2, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.tigaCooker, a: 0.5}];
