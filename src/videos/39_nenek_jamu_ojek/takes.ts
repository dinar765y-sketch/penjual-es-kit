// Camera for "Nenek Jamu Ini Balapan Lawan Driver Ojol Tiap Pagi": 26 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). RESTAGE v2 (motion 21.4 -> target 25): engine caps
// push creep at k=1.2 (push>=1.08 already max), so the real levers are used instead:
// 2-3 keys EVERY shot (arc swing 30-44deg, dur 0.45-0.65, size step MS->MCU / FS->MS),
// explicit arc drift 12-16deg + crane on first keys (was implicit 5deg drift, single key
// on half the shots), settle [0.10,0.40] opening push, track=3 follow on travel shots,
// pull-back 0.90 reveal keys on dialogue shots, ECU inserts orbit +-20-22deg.
// Shot boundaries/dissolves/duration unchanged (1879f) so voice sync is untouched.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
const END = 62.605;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  hp: [[0, 1.12, -0.55], 1.05],      // phone ORDER MASUK insert
  gelas: [[0, 1.05, -0.55], 0.98],   // jamu glass insert
  peta: [[0, 1.12, -0.55], 1.05],    // app map insert
  botol: [[0, 1.05, -0.55], 0.98],   // cold bottle insert
  rating: [[0, 1.12, -0.55], 1.05],  // 5-star rating insert
  uang: [[0, 1.05, -0.55], 0.98],    // banknotes insert
};
export const TAKES: Take[] = [
  {name: 'balapjalan', why: 'HOOK: grandma sprinting level with ojol motor, 3-key orbit chase', keys: [
    K(R.balapjalan, ['grandma', 'youngman'], 'FS', -18, 5, 47, {push: 1.12, track: 3, sy: -0.3, arc: 14, crane: 3, settle: [0.1, 0.4], ease: 'lin', roll: -1.5, roll1: 1.5}),
    K(mid(R.balapjalan, R.balapmuka, 0.52), ['grandma', 'youngman'], 'MS', 16, 3, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.balapjalan, R.balapmuka, 0.86), 'grandma', 'MCU', -8, 6, 45, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'balapmuka', why: 'MCU laughing sprint, driver behind, orbit swing', keys: [
    K(R.balapmuka, 'grandma', 'MS', -16, 2, 45, {push: 1.14, track: 3, sy: -0.3, arc: 15, crane: 4, settle: [0.1, 0.4], ease: 'lin'}),
    K(mid(R.balapmuka, R.aplikasi, 0.52), 'grandma', 'MCU', 17, 5, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.balapmuka, R.aplikasi, 0.86), ['grandma', 'youngman'], 'MS', -6, 4, 46, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.1, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'aplikasi', why: 'driver on phone, grandma sprints past front, camera swings to her', keys: [
    K(R.aplikasi, ['youngman', 'grandma'], 'FS', 17, 5, 47, {push: 1.12, track: 3, sy: -0.3, arc: -14, crane: 3, settle: [0.1, 0.4], ease: 'lin'}),
    K(mid(R.aplikasi, R.antre, 0.5), 'grandma', 'MS', -16, 3, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.aplikasi, R.antre, 0.85), 'grandma', 'MCU', 8, 6, 45, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'antre', why: 'queue cheering, grandma hawking glass, orbit + pull-back reveal', keys: [
    K(R.antre, ['grandma', 'woman'], 'MS', -16, 5, 47, {push: 1.12, sy: -0.18, arc: 13, crane: 3, settle: [0.1, 0.4]}),
    K(mid(R.antre, R.hpmasuk, 0.5), 'grandma', 'MCU', 17, 3, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 0.9, sy: -0.18, smooth: 3}),
    K(mid(R.antre, R.hpmasuk, 0.85), 'woman', 'MCU', -8, 6, 45, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, sy: -0.18, smooth: 3})]},
  {name: 'hpmasuk', why: 'INSERT phone ORDER MASUK ECU orbit +-20, 3 keys', keys: [
    K(R.hpmasuk, 'prop:hp', 'MCU', -20, 6, 45, {push: 1.14, ecu: true, sy: -0.18, arc: 12, crane: -3, settle: [0.1, 0.35]}),
    K(mid(R.hpmasuk, R.angkatbakul, 0.5), 'prop:hp', 'MCU', 20, 3, 43, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.16, ecu: true, sy: -0.18, smooth: 3}),
    K(mid(R.hpmasuk, R.angkatbakul, 0.85), 'prop:hp', 'MCU', -8, 7, 44, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, ecu: true, sy: -0.18, smooth: 3})]},
  {name: 'angkatbakul', why: 'heaving bakul onto back then sprinting out, orbit follow', keys: [
    K(R.angkatbakul, 'grandma', 'MS', -14, 4, 47, {push: 1.12, track: 3, sy: -0.3, arc: 14, crane: 4, settle: [0.1, 0.4], ease: 'lin'}),
    K(mid(R.angkatbakul, R.drivergang, 0.52), 'grandma', 'MCU', 16, 6, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.angkatbakul, R.drivergang, 0.86), 'grandma', 'MS', -6, 3, 46, {move: 'arc', lead: 0.2, dur: 0.4, push: 0.94, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'drivergang', why: 'driver gunning through narrow alley, orbit chase', keys: [
    K(R.drivergang, 'youngman', 'MS', 18, 9, 47, {push: 1.14, track: 3, sy: -0.3, arc: -15, crane: -4, settle: [0.1, 0.4], ease: 'lin', roll: 1.5, roll1: -1.5}),
    K(mid(R.drivergang, R.lompatpasar, 0.52), 'youngman', 'MCU', -16, 4, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.drivergang, R.lompatpasar, 0.86), 'youngman', 'MS', 7, 7, 46, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.1, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'lompatpasar', why: 'grandma leaping market crates, camera dives in on jump', keys: [
    K(R.lompatpasar, 'grandma', 'WS', -17, 6, 47, {push: 1.12, track: 3, sy: -0.3, arc: 14, crane: 3, settle: [0.1, 0.4], ease: 'lin'}),
    K(mid(R.lompatpasar, R.macet, 0.45), 'grandma', 'MS', 16, 3, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.lompatpasar, R.macet, 0.84), 'grandma', 'MCU', -7, 7, 45, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'macet', why: 'driver stuck in motor jam on bridge, orbit + pull-back', keys: [
    K(R.macet, ['youngman', 'man'], 'FS', -16, 6, 47, {push: 1.12, sy: -0.18, arc: 13, crane: 3, settle: [0.1, 0.4]}),
    K(mid(R.macet, R.seberang, 0.54), 'youngman', 'MCU', 13, 3, 44, {move: 'arc', lead: 0.22, dur: 0.55, push: 0.9, sy: -0.18, smooth: 3}),
    K(mid(R.macet, R.seberang, 0.85), ['youngman', 'man'], 'MS', -7, 6, 46, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, sy: -0.18, smooth: 3})]},
  {name: 'seberang', why: 'grandma sprinting across bridge waving, orbit chase', keys: [
    K(R.seberang, 'grandma', 'MS', 17, 2, 47, {push: 1.14, track: 3, sy: -0.3, arc: -15, crane: 5, settle: [0.1, 0.4], ease: 'lin'}),
    K(mid(R.seberang, R.lobi, 0.5), 'grandma', 'MCU', -16, 6, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.seberang, R.lobi, 0.85), 'grandma', 'MS', 7, 4, 46, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.1, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'lobi', why: 'office lobby queue, pouring glass, orbit + pull-back', keys: [
    K(R.lobi, ['grandma', 'woman'], 'MS', -16, 5, 47, {push: 1.12, sy: -0.18, arc: 13, crane: 3, settle: [0.1, 0.4]}),
    K(mid(R.lobi, R.teguk, 0.55), 'grandma', 'MCU', 17, 3, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 0.9, sy: -0.18, smooth: 3})]},
  {name: 'teguk', why: 'INSERT jamu glass drained ECU orbit +-21', keys: [
    K(R.teguk, 'prop:gelas', 'MCU', 21, 6, 45, {push: 1.14, ecu: true, sy: -0.18, arc: -12, crane: -3, settle: [0.1, 0.35]}),
    K(mid(R.teguk, R.putarpeta, 0.52), 'prop:gelas', 'MCU', -21, 3, 43, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.16, ecu: true, sy: -0.18, smooth: 3})]},
  {name: 'putarpeta', why: 'driver circling following app map, camera counter-orbits', keys: [
    K(R.putarpeta, 'youngman', 'MS', -19, 7, 47, {push: 1.12, track: 3, sy: -0.3, arc: 15, crane: -3, settle: [0.1, 0.4], ease: 'lin', roll: -1.5, roll1: 1.5}),
    K(mid(R.putarpeta, R.tuangkedua, 0.52), 'youngman', 'MS', 17, 4, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.14, track: 3, sy: -0.3, smooth: 3}),
    K(mid(R.putarpeta, R.tuangkedua, 0.86), 'youngman', 'MS', -8, 8, 46, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.1, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'tuangkedua', why: 'second glass at coffee stall, cheers, orbit subjects', keys: [
    K(R.tuangkedua, ['grandma', 'kakek'], 'MS', 16, 5, 47, {push: 1.12, sy: -0.18, arc: -13, crane: 3, settle: [0.1, 0.4]}),
    K(mid(R.tuangkedua, R.nahpintas, 0.5), 'grandma', 'MCU', -17, 3, 44, {move: 'arc', lead: 0.25, dur: 0.6, push: 0.9, sy: -0.18, smooth: 3}),
    K(mid(R.tuangkedua, R.nahpintas, 0.85), 'kakek', 'MS', 8, 6, 45, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, sy: -0.18, smooth: 3})]},
  {name: 'nahpintas', why: 'Nah: sprinting into shortcut alley, orbit chase', keys: [
    K(R.nahpintas, 'grandma', 'MS', -17, 8, 47, {push: 1.14, track: 3, sy: -0.3, arc: 15, crane: -4, settle: [0.1, 0.4], ease: 'lin'}),
    K(mid(R.nahpintas, R.petabingung, 0.55), 'grandma', 'MCU', 16, 4, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.14, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'petabingung', why: 'INSERT app map spinning ECU orbit +-20, 3 keys', keys: [
    K(R.petabingung, 'prop:peta', 'MCU', -20, 6, 45, {push: 1.14, ecu: true, sy: -0.18, arc: 12, crane: -3, settle: [0.1, 0.35]}),
    K(mid(R.petabingung, R.pegal, 0.5), 'prop:peta', 'MCU', 20, 3, 43, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.16, ecu: true, sy: -0.18, smooth: 3}),
    K(mid(R.petabingung, R.pegal, 0.85), 'prop:peta', 'MCU', -8, 7, 44, {move: 'arc', lead: 0.2, dur: 0.4, push: 1.12, ecu: true, sy: -0.18, smooth: 3})]},
  {name: 'pegal', why: 'shoulder massage, customer swaying, orbit + pull-back', keys: [
    K(R.pegal, ['grandma', 'kakek'], 'MS', -16, 5, 47, {push: 1.12, sy: -0.18, arc: 13, crane: 3, settle: [0.1, 0.35]}),
    K(mid(R.pegal, R.ngantuk, 0.52), 'kakek', 'MCU', 17, 3, 44, {move: 'arc', lead: 0.22, dur: 0.5, push: 0.9, sy: -0.18, smooth: 3})]},
  {name: 'ngantuk', why: 'sleepy guard post, glass wakes him, orbit push', keys: [
    K(R.ngantuk, ['grandma', 'kakek'], 'MS', 16, 5, 47, {push: 1.12, sy: -0.18, arc: -13, crane: 3, settle: [0.1, 0.35]}),
    K(mid(R.ngantuk, R.botoldingin, 0.52), 'kakek', 'MCU', -17, 3, 44, {move: 'arc', lead: 0.22, dur: 0.55, push: 1.14, sy: -0.18, smooth: 3})]},
  {name: 'botoldingin', why: 'INSERT cold bottle ECU orbit +-21', keys: [
    K(R.botoldingin, 'prop:botol', 'MCU', 21, 6, 45, {push: 1.14, ecu: true, sy: -0.18, arc: -12, crane: -3, settle: [0.1, 0.35]}),
    K(mid(R.botoldingin, R.jamuhangat, 0.52), 'prop:botol', 'MCU', -21, 3, 43, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.16, ecu: true, sy: -0.18, smooth: 3})]},
  {name: 'jamuhangat', why: 'warm jamu served in park, tasting, orbit + pull-back', keys: [
    K(R.jamuhangat, ['grandma', 'woman'], 'MS', -16, 5, 47, {push: 1.12, sy: -0.18, arc: 13, crane: 3, settle: [0.1, 0.4]}),
    K(mid(R.jamuhangat, R.ratingecu, 0.52), 'woman', 'MCU', 17, 3, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 0.9, sy: -0.18, smooth: 3})]},
  {name: 'ratingecu', why: 'INSERT 5 stars lighting ECU orbit +-22', keys: [
    K(R.ratingecu, 'prop:rating', 'MCU', -22, 6, 45, {push: 1.14, ecu: true, sy: -0.18, arc: 12, crane: -3, settle: [0.1, 0.35]}),
    K(mid(R.ratingecu, R.melongo, 0.52), 'prop:rating', 'MCU', 22, 3, 43, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.16, ecu: true, sy: -0.18, smooth: 3})]},
  {name: 'melongo', why: 'driver gaping, grandma sprints past, camera swings to her', keys: [
    K(R.melongo, ['youngman', 'grandma'], 'FS', 17, 5, 47, {push: 1.12, track: 3, sy: -0.3, arc: -14, crane: 3, settle: [0.1, 0.35], ease: 'lin'}),
    K(mid(R.melongo, R.serahdriver, 0.52), 'grandma', 'MS', -16, 3, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.14, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'serahdriver', why: 'driver surrenders, orders jamu, cheers, orbit + pull-back', keys: [
    K(R.serahdriver, ['grandma', 'youngman'], 'MS', -16, 5, 47, {push: 1.12, sy: -0.18, arc: 13, crane: 3, settle: [0.1, 0.4]}),
    K(mid(R.serahdriver, R.bayarecu, 0.52), 'youngman', 'MCU', 17, 3, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 0.9, sy: -0.18, smooth: 3})]},
  {name: 'bayarecu', why: 'INSERT banknotes ECU orbit +-20, 3 keys', keys: [
    K(R.bayarecu, 'prop:uang', 'MCU', 20, 6, 45, {push: 1.14, ecu: true, sy: -0.18, arc: -12, crane: -3, settle: [0.1, 0.35]}),
    K(mid(R.bayarecu, R.balaplagi, 0.5), 'prop:uang', 'MCU', -20, 3, 43, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.16, ecu: true, sy: -0.18, smooth: 3}),
    K(mid(R.bayarecu, R.balaplagi, 0.85), 'prop:uang', 'MCU', 8, 7, 44, {move: 'arc', lead: 0.2, dur: 0.45, push: 1.12, ecu: true, sy: -0.18, smooth: 3})]},
  {name: 'balaplagi', why: 'dusk rematch sprint level with motor, orbit chase', keys: [
    K(R.balaplagi, ['grandma', 'youngman'], 'FS', -18, 5, 47, {push: 1.14, track: 3, sy: -0.3, arc: 14, crane: 3, settle: [0.1, 0.35], ease: 'lin', roll: -1.5, roll1: 1.5}),
    K(mid(R.balaplagi, R.traktir, 0.52), ['grandma', 'youngman'], 'MS', 16, 3, 44, {move: 'arc', lead: 0.25, dur: 0.55, push: 1.14, track: 3, sy: -0.3, smooth: 3})]},
  {name: 'traktir', why: 'outcome: free jamu for all, glasses up, orbit + pull-back', keys: [
    K(R.traktir, ['grandma', 'youngman'], 'MS', 16, 5, 47, {push: 1.12, sy: -0.18, arc: -13, crane: 3, settle: [0.1, 0.35]}),
    K(mid(R.traktir, END, 0.52), 'grandma', 'MCU', -17, 3, 44, {move: 'arc', lead: 0.22, dur: 0.55, push: 0.9, sy: -0.18, smooth: 3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.balapmuka, R.aplikasi, R.antre, R.hpmasuk, R.angkatbakul, R.drivergang, R.lompatpasar, R.macet, R.seberang, R.lobi, R.teguk, R.putarpeta, R.tuangkedua, R.nahpintas, R.petabingung, R.pegal, R.ngantuk, R.botoldingin, R.jamuhangat, R.ratingecu, R.melongo, R.serahdriver, R.bayarecu, R.balaplagi, R.traktir];
export const KICKS: Kick[] = [{t: R.ratingecu + 0.5, a: 8, z: 0.03}, {t: R.melongo + 0.3, a: 8, z: 0.03}, {t: R.lompatpasar + 1.35, a: 6, z: 0.02}, {t: R.nahpintas + 0.4, a: 6, z: 0.02}]; // punchline + jump landing + reveal
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.nahpintas, a: 0.55}]; // reveal flash on "Nah,"
