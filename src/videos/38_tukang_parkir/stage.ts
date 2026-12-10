// "Tukang Parkir yang Tahu Plat Motor Sebelum Datang" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 10 physically different places:
// gerbang pasar malam neon -> pos ECU -> jalan raya -> tikungan -> area parkir -> lapak ->
// panggung bianglala -> warung kopi/bakso -> gang -> interior pos. Hero teman = rompi+celana
// ORANYE parkir + pluit oranye raksasa (set). Scooters are engine cars kind 'scooter' with
// seated riders; they MOVE in 8 shots (meluncur/mundur/antre/berurutan/arah berlawanan).
// Every shot's action = narration verb, full-body + prop, max amplitude (motion target 25).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, carOn, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SCOOTER, seatOnScooter} from '../../engine/kits/spbu/spbuData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const park = (p: V3, ry: number, col: string): CarP => ({p, ry, col, kind: 'scooter', hl: SCOOTER.hl, hw: SCOOTER.hw});
const ride = (keys: Key[], lf: number, col: string): CarP => ({...carOn(keys, lf, col, 0), kind: 'scooter', hl: SCOOTER.hl, hw: SCOOTER.hw});
const rider = (who: PersonP['who'], c: CarP, o: Partial<PersonP> = {}): PersonP =>
  ({who, p: seatOnScooter(c), sit: true, inCar: true, view: 'side', dir: Math.cos(c.ry ?? 0) >= 0 ? 1 : -1, act: 'idle', ...o});
const HERO = 'teman' as const;

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const half = Math.round(s.len * 0.5), third = Math.round(s.len * 0.34), twothird = Math.round(s.len * 0.67);
  switch (s.name) {
    case 'hookarah':
      // HOOK: directing an EMPTY road with both arms, bouncing, whistle ready.
      P.push({who: HERO, p: [-0.35, 0, -0.25], ...seq(lf, [[0, 'cheer', 'grin'], [third, 'jaja', 'proud'], [twothird, 'bounce', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [0.05, 0, -1.2], act: 'cheer', expr: 'happy', gaze: [-0.35, 1.1, -0.25]},
        {who: 'kid', p: [0.48, 0, -1.3], act: 'cheer', expr: 'grin', bg: true});
      break;
    case 'hookpluit':
      // Blowing the whistle hard beside the giant whistle + ticket-roll ECU prop.
      P.push({who: HERO, p: [-0.62, 0, -0.3], ...seq(lf, [[0, 'cicip', 'proud'], [third, 'bounce', 'grin'], [twothird, 'cheer', 'grin']]), gaze: 'cam'});
      break;
    case 'karcisECU':
      break; // pure insert: giant ticket 4713
    case 'jalankosong':
      // The road is empty: he spins looking both ways, then huge shrug.
      P.push({who: HERO, p: [-0.1, 0, -0.25], ...seq(lf, [[0, 'bounce', 'surprised'], [third, 'jaja', 'worried'], [twothird, 'shrug', 'surprised']]), gaze: 'cam', sweat: true});
      break;
    case 'motordatang': {
      // Scooter slides in fast from the bend; hero leaps aside sprinting.
      const c = ride([[0, -2.9, -0.9], [s.len, 0.75, -0.9]], lf, '#2a9ad8'); K.push(c);
      const [hx] = pathAt([[0, -0.15, -0.1], [s.len, 1.25, -0.1]], lf);
      P.push(rider('rudi', c, {expr: 'surprised'}),
        {who: HERO, p: [hx, 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.6, sweat: true});
      break; }
    case 'platECU': {
      // Plate insert on the scooter; rider stands beside it jaw-dropped, hopping.
      K.push(park([0.35, 0, -0.95], 0, '#2a9ad8'));
      P.push({who: 'rudi', p: [-0.82, 0, -0.35], ...seq(lf, [[0, 'bounce', 'surprised'], [half, 'cheer', 'surprised']]), gaze: [0, 0.98, -0.4]});
      break; }
    case 'sobek':
      // Tearing the ticket with both arms wide, then handing it over.
      P.push({who: HERO, p: [-0.55, 0, -0.25], view: 'side', dir: 1, ...seq(lf, [[0, 'pull', 'proud'], [third, 'bounce', 'grin'], [twothird, 'serah', 'grin']]), gaze: [0.55, 1.0, -0.55]},
        {who: 'rudi', p: [0.58, 0, -0.6], ...seq(lf, [[0, 'bounce', 'surprised'], [half, 'cheer', 'happy']]), gaze: [-0.55, 1.0, -0.25]});
      break;
    case 'mundur': {
      // Scooter reversing; hero walks backwards directing with both arms.
      const c = {...ride([[0, 1.25, -1.0], [s.len, -0.95, -1.0]], lf, '#e85a7a'), ry: 0}; K.push(c);
      const [hx] = pathAt([[0, 1.3, -0.15], [s.len, -0.1, -0.15]], lf);
      P.push(rider('youngman', c, {expr: 'worried', dir: 1}),
        {who: HERO, p: [hx, 0, -0.15], view: 'side', dir: -1, ...seq(lf, [[0, 'wave', 'proud'], [third, 'jaja', 'grin'], [twothird, 'present', 'proud']]), pace: 1.35});
      break; }
    case 'teriak':
      // Shouting the next number before any engine sound; market women turn.
      P.push({who: HERO, p: [-0.5, 0, -0.25], ...seq(lf, [[0, 'jaja', 'proud'], [third, 'bounce', 'grin'], [twothird, 'cheer', 'proud']]), gaze: 'cam'},
        {who: 'shopper', p: [0.5, 0, -0.7], act: 'bounce', expr: 'surprised', gaze: [-0.5, 1.1, -0.25]},
        {who: 'kid', p: [0.8, 0, -1.2], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'ibuberhenti': {
      // Mothers freeze mid-shopping; hero sprints through the background.
      const [hx] = pathAt([[0, -1.9, -1.2], [s.len, 1.15, -1.2]], lf);
      P.push({who: 'shopper', p: [-0.42, 0, -0.25], ...seq(lf, [[0, 'lari', 'happy'], [Math.round(s.len * 0.35), 'bounce', 'surprised']]), view: 'side', dir: 1, pace: 1.1},
        {who: 'woman', p: [0.46, 0, -0.7], act: 'cheer', expr: 'surprised', gaze: [-0.42, 1.0, -0.25]},
        {who: HERO, p: [hx, 0, -1.2], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.6, bg: true});
      break; }
    case 'antre': {
      // Queue of three scooters creeping forward; hero sprints alongside.
      const cols = ['#2a9ad8', '#f2b234', '#3f9a8c'], who = ['rudi', 'pelanggan', 'youngman'] as const;
      [-1.75, -0.45, 0.85].forEach((x0, i) => {
        const c = ride([[0, x0, -1.0], [s.len, x0 + 1.05, -1.0]], lf, cols[i]); K.push(c);
        P.push(rider(who[i], c, {expr: i === 1 ? 'surprised' : 'happy'}));
      });
      const [hx] = pathAt([[0, -1.6, -0.1], [s.len, 1.05, -0.1]], lf);
      P.push({who: HERO, p: [hx, 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.65, sweat: true});
      break; }
    case 'dirigen': {
      // Conducting the queue like a dangdut orchestra, bouncing both arms.
      const a = park([-0.95, 0, -1.15], 0, '#2a9ad8'), b = park([0.95, 0, -1.15], Math.PI, '#e85a7a');
      K.push(a, b);
      P.push({who: HERO, p: [0, 0, -0.2], ...seq(lf, [[0, 'bounce', 'grin'], [third, 'jaja', 'proud'], [twothird, 'cheer', 'grin']]), gaze: 'cam'},
        rider('rudi', a, {act: 'bounce', expr: 'happy'}), rider('pelanggan', b, {act: 'bounce', expr: 'happy', dir: -1}));
      break; }
    case 'warung':
      // Guessing the bakso seller's plate at the coffee stall.
      P.push({who: HERO, p: [-0.62, 0, -0.25], view: 'side', dir: 1, ...seq(lf, [[0, 'present', 'proud'], [third, 'bounce', 'grin'], [twothird, 'jaja', 'proud']]), gaze: [0.55, 1.0, -0.6]},
        {who: 'man', p: [0.58, 0, -0.65], ...seq(lf, [[0, 'bounce', 'happy'], [half, 'cheer', 'surprised']]), gaze: [-0.62, 1.0, -0.25]});
      break;
    case 'baksotumpah':
      // Bakso seller hops in shock, bowls flying (set), hero cheers.
      P.push({who: 'man', p: [-0.38, 0, -0.25], ...seq(lf, [[0, 'bounce', 'surprised'], [half, 'cheer', 'surprised']]), sweat: true, gaze: 'cam'},
        {who: HERO, p: [0.66, 0, -0.6], ...seq(lf, [[0, 'cheer', 'grin'], [half, 'bounce', 'proud']]), gaze: [-0.38, 1.0, -0.25]});
      break;
    case 'polisiantre': {
      // Police queueing at the very back; hero sprints past in front.
      const c = ride([[0, -2.2, -1.0], [s.len, -0.1, -1.0]], lf, '#26324e'); K.push(c);
      const [hx] = pathAt([[0, -0.85, -0.1], [s.len, 1.35, -0.1]], lf);
      P.push(rider('cop', c, {expr: 'worried'}),
        {who: HERO, p: [hx, 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.6});
      break; }
    case 'polisicatat': {
      // Police secretly writing down his own ticket number 7777; hero sprints past behind.
      const [hx] = pathAt([[0, -1.7, -1.25], [s.len, 1.3, -1.25]], lf);
      P.push({who: 'cop', p: [-0.5, 0, -0.3], ...seq(lf, [[0, 'tulis', 'surprised'], [twothird, 'bounce', 'surprised']]), gaze: [0.42, 1.0, -0.45]},
        {who: HERO, p: [hx, 0, -1.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.55, bg: true});
      break; }
    case 'nahurutan': {
      // Nah: regulars arrive in the same order — three scooters roll in 1-2-3.
      [-1.6, -0.25, 1.1].forEach((x0, i) => {
        const c = ride([[0, x0 - 0.85, -1.1], [s.len, x0 + 0.35, -1.1]], lf, ['#2a9ad8', '#f2b234', '#e85a7a'][i]); K.push(c);
        P.push(rider((['rudi', 'pelanggan', 'youngman'] as const)[i], c, {expr: 'happy'}));
      });
      P.push({who: HERO, p: [-0.72, 0, -0.15], ...seq(lf, [[0, 'present', 'proud'], [third, 'bounce', 'grin'], [twothird, 'cheer', 'proud']]), gaze: 'cam'});
      break; }
    case 'tiapmalam': {
      // Same crowd loop every night: people streaming both ways, hero cheering.
      const [ax] = pathAt([[0, -2.0, -0.95], [s.len, 0.45, -0.95]], lf);
      const [bx] = pathAt([[0, 2.0, -1.25], [s.len, -0.9, -1.25]], lf);
      P.push({who: HERO, p: [-0.25, 0, -0.2], ...seq(lf, [[0, 'cheer', 'proud'], [half, 'bounce', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [ax, 0, -0.85], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.45},
        {who: 'youngman', p: [bx, 0, -1.25], view: 'side', dir: -1, act: 'lari', expr: 'happy', pace: 1.45, bg: true},
        {who: 'kid', p: [1.02, 0, -0.55], act: 'bounce', expr: 'grin'});
      break; }
    case 'hafalECU':
      break; // pure insert: memorised plate book
    case 'sakti':
      // Writing tickets in advance, flexing like a mystic.
      P.push({who: HERO, p: [-0.42, 0, -0.25], ...seq(lf, [[0, 'tulis', 'proud'], [third, 'bounce', 'grin'], [twothird, 'flex', 'proud']]), gaze: 'cam'},
        {who: 'kid', p: [0.66, 0, -1.15], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'motorbaru': {
      // A NEW pink scooter comes the wrong way; hero back-pedals in panic.
      const c = ride([[0, 2.7, -0.95], [s.len, 0.25, -0.95]], lf, '#e0507a'); K.push(c);
      const [hx] = pathAt([[0, 0.25, -0.12], [s.len, -1.3, -0.12]], lf);
      P.push(rider('pelanggan', c, {expr: 'surprised'}),
        {who: HERO, p: [hx, 0, -0.12], view: 'side', dir: -1, act: 'lari', expr: 'surprised', pace: 1.65, sweat: true});
      break; }
    case 'paniklari': {
      // Panic sprint across the whole frame hunting a blank ticket.
      const [hx] = pathAt([[0, -1.55, -0.2], [s.len, 1.45, -0.2]], lf);
      P.push({who: HERO, p: [hx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'worried', pace: 1.75, sweat: true},
        {who: 'kid', p: [0.55, 0, -1.15], act: 'bounce', expr: 'surprised', bg: true});
      break; }
    case 'daftarbaru':
      break; // pure insert: new plate 9999 written into the book
    case 'akhirpluit':
      // Outcome: proudest whistle in the night market, crowd cheering.
      P.push({who: HERO, p: [0, 0, -0.2], ...seq(lf, [[0, 'cheer', 'grin'], [third, 'jaja', 'proud'], [twothird, 'bounce', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [-0.88, 0, -0.8], act: 'cheer', expr: 'happy', gaze: [0, 1.1, -0.2]},
        {who: 'kid', p: [0.76, 0, -0.85], act: 'bounce', expr: 'grin'},
        {who: 'rudi', p: [0.95, 0, -1.3], act: 'cheer', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 19.5 + f / 30 / 120, nStoryCars: K.length};
}
