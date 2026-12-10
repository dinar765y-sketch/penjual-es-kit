// Camera v2 RESTAGE motion 19.1 -> target 25 (Timbangan 26.2): 24 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES, unchanged). Diagnosis v1 (mean abs diff/shot on
// FINAL): runs 21-24, antrelompat 16, everything else 5.8-13.4; ECU inserts weakest
// (bayarharga 5.8, topleskosong 6.1, bukutabungan 6.6, papanecu 7.0, lacipenuh 7.9).
// Engine fact: push saturates - k=1+min(0.2,(push-1)*2.5), so nominal push >=1.08 all
// cap at the same 1.20 rect expansion; push 1.35 is set per brief but the REAL levers
// are: THREE keys/shot (two arc travels, az swing 44-48deg total + arc drift during
// holds = ~75deg azimuth path vs ~37deg v1), crane el travel, fov breathing 44<->36,
// tighter sizes (MS->MCU on weak shots), tighter ECU prop radii, ease lin (no slow
// ends), settle 0.10, smooth 3, tight track on runners. Signs whole at first
// appearance (push-in only from whole framing), DOF off in engine look.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  laci: [[0, 0.98, -0.55], 1.04],     // cash drawer ECU (v1 1.22: too small in frame)
  harga: [[0, 1.02, -0.55], 1.0],     // price board + 5RB bill ECU (v1 1.18)
  buku: [[0.05, 1.0, -0.55], 1.0],    // savings book + stamp ECU (v1 1.18)
  papan: [[0, 1.04, -0.6], 1.02],     // 10=1 board ECU (v1 1.22)
  toples: [[0.15, 1.02, -0.5], 1.0],  // empty giant jar ECU (v1 1.18)
};
export const TAKES: Take[] = [
  {name: 'hooktuang', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.hooktuang, ['baker', 'kid'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.hooktuang, R.pulangpermen, 0.42), ['baker', 'kid'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.hooktuang, R.pulangpermen, 0.74), ['baker', 'kid'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'pulangpermen', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.pulangpermen, ['kid', 'paperboy'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 5, sy: -0.42}),
    K(mid(R.pulangpermen, R.lacipenuh, 0.42), ['kid', 'paperboy'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 5, sy: -0.42}),
    K(mid(R.pulangpermen, R.lacipenuh, 0.74), ['kid', 'paperboy'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 5, sy: -0.42})]},
  {name: 'lacipenuh', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.lacipenuh, 'prop:laci', 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.lacipenuh, R.antrepanjang, 0.42), 'prop:laci', 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.lacipenuh, R.antrepanjang, 0.74), 'prop:laci', 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true})]},
  {name: 'antrepanjang', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.antrepanjang, ['kid', 'baker'], 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.antrepanjang, R.bayarharga, 0.42), ['kid', 'baker'], 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.antrepanjang, R.bayarharga, 0.74), ['kid', 'baker'], 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'bayarharga', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.bayarharga, 'prop:harga', 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.bayarharga, R.duapermen, 0.42), 'prop:harga', 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.bayarharga, R.duapermen, 0.74), 'prop:harga', 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true})]},
  {name: 'duapermen', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.duapermen, ['baker', 'kid'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.duapermen, R.kotakpensil, 0.42), ['baker', 'kid'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.duapermen, R.kotakpensil, 0.74), ['baker', 'kid'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'kotakpensil', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.kotakpensil, ['kid', 'paperboy'], 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.kotakpensil, R.menararoboh, 0.42), ['kid', 'paperboy'], 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.kotakpensil, R.menararoboh, 0.74), ['kid', 'paperboy'], 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'menararoboh', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.menararoboh, ['kid', 'paperboy'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.menararoboh, R.hitungtimbang, 0.42), ['kid', 'paperboy'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.menararoboh, R.hitungtimbang, 0.74), ['kid', 'paperboy'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'hitungtimbang', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.hitungtimbang, ['kid', 'paperboy'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.hitungtimbang, R.tukargerbang, 0.42), ['kid', 'paperboy'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.hitungtimbang, R.tukargerbang, 0.74), ['kid', 'paperboy'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 7, sy: -0.42})]},
  {name: 'tukargerbang', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.tukargerbang, ['kid', 'paperboy'], 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.tukargerbang, R.gorengangkat, 0.42), ['kid', 'paperboy'], 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.tukargerbang, R.gorengangkat, 0.74), ['kid', 'paperboy'], 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 7, sy: -0.42})]},
  {name: 'gorengangkat', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.gorengangkat, ['baker'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.gorengangkat, R.laribukakantin, 0.42), ['baker'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.gorengangkat, R.laribukakantin, 0.74), ['baker'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 7, sy: -0.42})]},
  {name: 'laribukakantin', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.laribukakantin, ['baker'], 'MS', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 5, sy: -0.5}),
    K(mid(R.laribukakantin, R.pasarkarung, 0.42), ['baker'], 'MS', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 5, sy: -0.5}),
    K(mid(R.laribukakantin, R.pasarkarung, 0.74), ['baker'], 'MS', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 5, sy: -0.5})]},
  {name: 'pasarkarung', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.pasarkarung, ['baker', 'shopper'], 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.pasarkarung, R.pikuljalan, 0.42), ['baker', 'shopper'], 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.pasarkarung, R.pikuljalan, 0.74), ['baker', 'shopper'], 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 7, sy: -0.42})]},
  {name: 'pikuljalan', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.pikuljalan, ['baker'], 'MS', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 5, sy: -0.5}),
    K(mid(R.pikuljalan, R.nahpapan, 0.42), ['baker'], 'MS', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 5, sy: -0.5}),
    K(mid(R.pikuljalan, R.nahpapan, 0.74), ['baker'], 'MS', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 5, sy: -0.5})]},
  {name: 'nahpapan', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.nahpapan, ['baker', 'kid'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.nahpapan, R.bukutabungan, 0.42), ['baker', 'kid'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 0.9, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.nahpapan, R.bukutabungan, 0.74), ['baker', 'kid'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'bukutabungan', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.bukutabungan, 'prop:buku', 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.bukutabungan, R.papanecu, 0.42), 'prop:buku', 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.bukutabungan, R.papanecu, 0.74), 'prop:buku', 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true})]},
  {name: 'papanecu', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.papanecu, 'prop:papan', 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.papanecu, R.piringnasi, 0.42), 'prop:papan', 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.papanecu, R.piringnasi, 0.74), 'prop:papan', 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true})]},
  {name: 'piringnasi', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.piringnasi, ['baker', 'kid'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 5, sy: -0.42}),
    K(mid(R.piringnasi, R.tukartoples, 0.42), ['baker', 'kid'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 5, sy: -0.42}),
    K(mid(R.piringnasi, R.tukartoples, 0.74), ['baker', 'kid'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 5, sy: -0.42})]},
  {name: 'tukartoples', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.tukartoples, ['kid', 'baker'], 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.tukartoples, R.makanbersama, 0.42), ['kid', 'baker'], 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.tukartoples, R.makanbersama, 0.74), ['kid', 'baker'], 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'makanbersama', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.makanbersama, ['kid', 'paperboy'], 'MCU', -14, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.makanbersama, R.uangbesar, 0.42), ['kid', 'paperboy'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.makanbersama, R.uangbesar, 0.74), ['kid', 'paperboy'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 7, sy: -0.42})]},
  {name: 'uangbesar', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.uangbesar, ['kid', 'baker'], 'MCU', 23, 8, 44, {push: 1.35, arc: -11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.uangbesar, R.antrelompat, 0.42), ['kid', 'baker'], 'MCU', -21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: -7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 8, sy: -0.42}),
    K(mid(R.uangbesar, R.antrelompat, 0.74), ['kid', 'baker'], 'MCU', 13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: 8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 8, sy: -0.42})]},
  {name: 'antrelompat', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.antrelompat, ['baker', 'kid'], 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.antrelompat, R.topleskosong, 0.42), ['baker', 'kid'], 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 7, sy: -0.42}),
    K(mid(R.antrelompat, R.topleskosong, 0.74), ['baker', 'kid'], 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 7, sy: -0.42})]},
  {name: 'topleskosong', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.topleskosong, 'prop:toples', 'MCU', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.topleskosong, R.laribelilagi, 0.42), 'prop:toples', 'MCU', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true}),
    K(mid(R.topleskosong, R.laribelilagi, 0.74), 'prop:toples', 'MCU', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 6, sy: -0.3, ecu: true})]},
  {name: 'laribelilagi', why: 'v2 arc44+drift, crane, fov breathe, push1.35', keys: [
    K(R.laribelilagi, ['baker'], 'MS', -23, 8, 44, {push: 1.35, arc: 11, crane: -5, fov1: 36, ease: 'lin', settle: [0.1, 0.4], smooth: 3, track: 5, sy: -0.5}),
    K(mid(R.laribelilagi, R.laribelilagi + 2.25, 0.42), ['baker'], 'MS', 21, 2, 37, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.35, arc: 7, crane: 5, fov1: 44, ease: 'lin', smooth: 3, track: 5, sy: -0.5}),
    K(mid(R.laribelilagi, R.laribelilagi + 2.25, 0.74), ['baker'], 'MS', -13, 7, 43, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.35, arc: -8, crane: -4, fov1: 37, ease: 'lin', smooth: 3, track: 5, sy: -0.5})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.pulangpermen, R.lacipenuh, R.antrepanjang, R.bayarharga, R.duapermen, R.kotakpensil, R.menararoboh, R.hitungtimbang, R.tukargerbang, R.gorengangkat, R.laribukakantin, R.pasarkarung, R.pikuljalan, R.nahpapan, R.bukutabungan, R.papanecu, R.piringnasi, R.tukartoples, R.makanbersama, R.uangbesar, R.antrelompat, R.topleskosong, R.laribelilagi];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
