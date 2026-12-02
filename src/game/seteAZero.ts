/**
 * Sete a Zero (7a0) & Legend Be-A-Pro Career Simulation Engine
 *
 * 1. SETE A ZERO (7a0):
 *    - 8 Formations, 3 Playing Styles
 *    - 11-Roll Historical World Cup Draft with Strict Positional Locking
 *    - 3 Limited Rerolls ("Another Team" vs "Another Cup")
 *    - 3 Modes: Classic (with stats/advice), Almanac ("From Memory" / Hard Mode), Daily Challenge
 *    - 7-Match World Cup Tournament Simulator (3 Group + 4 Knockout rounds)
 *    - The Holy Grail: 7 Matches, 7 Wins, 0 Goals Conceded (7–0 Clean Sheet Sweep)
 *    - Persistent Historical Scorer Collection
 *
 * 2. BE-A-PRO CAREER MODE:
 *    - Name custom player, pick nation, position, starting age 17
 *    - Realistic season-by-season simulation with match ratings, goals, assists
 *    - Weekly wages, accumulated career wealth convertible to club funds
 *    - Skill Points (SP) allocation for PAC, SHO, FIN, PAS, DRI, DEF, PHY
 *    - Transfer market offers and ladder from tier 1 academy to Champions League giants
 */

export type SeteAZeroFormation =
  | '4-3-3'
  | '4-4-2'
  | '4-2-3-1'
  | '4-2-4'
  | '3-5-2'
  | '5-3-2'
  | '4-5-1'
  | '3-4-3';

export type SeteAZeroStyle = 'Defensive' | 'Balanced' | 'Attacking';
export type SeteAZeroGameMode = 'classic' | 'almanac' | 'daily';

export interface HistoricalPlayer {
  id: string;
  name: string;
  nation: string;
  year: number;
  pos: 'GK' | 'LB' | 'CB' | 'RB' | 'CDM' | 'CM' | 'CAM' | 'LW' | 'RW' | 'ST';
  ovr: number;
  att: number;
  def: number;
  isLegend: boolean; // Golden Legend Seal for tournament standout
  eraNote: string;
}

export interface HistoricalSquad {
  id: string;
  nation: string;
  year: number;
  tournament: string; // e.g. "Mexico 1970", "Spain 1982"
  eraBadge: string;
  attAvg: number;
  defAvg: number;
  players: HistoricalPlayer[];
}

export interface SeteAZeroSlot {
  index: number;
  pos: 'GK' | 'LB' | 'CB' | 'RB' | 'CDM' | 'CM' | 'CAM' | 'LW' | 'RW' | 'ST';
  role: 'GK' | 'DEF' | 'MID' | 'FWD';
  label: string;
}

export const SETE_A_ZERO_FORMATIONS: Record<SeteAZeroFormation, { name: string; desc: string; slots: SeteAZeroSlot[] }> = {
  '4-3-3': {
    name: '4-3-3 Attack',
    desc: 'Balanced wing play with a lone striker and attacking midfielders.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'LB', role: 'DEF', label: 'Left Back' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back (L)' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back (R)' },
      { index: 4, pos: 'RB', role: 'DEF', label: 'Right Back' },
      { index: 5, pos: 'CDM', role: 'MID', label: 'Defensive Mid' },
      { index: 6, pos: 'CM', role: 'MID', label: 'Central Mid' },
      { index: 7, pos: 'CAM', role: 'MID', label: 'Playmaker' },
      { index: 8, pos: 'LW', role: 'FWD', label: 'Left Winger' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Center Forward' },
      { index: 10, pos: 'RW', role: 'FWD', label: 'Right Winger' },
    ],
  },
  '4-4-2': {
    name: '4-4-2 Classic',
    desc: 'Dual strikers backed by structured two-way midfield banks.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'LB', role: 'DEF', label: 'Left Back' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back (L)' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back (R)' },
      { index: 4, pos: 'RB', role: 'DEF', label: 'Right Back' },
      { index: 5, pos: 'LW', role: 'MID', label: 'Left Mid' },
      { index: 6, pos: 'CM', role: 'MID', label: 'Central Mid' },
      { index: 7, pos: 'CDM', role: 'MID', label: 'Holding Mid' },
      { index: 8, pos: 'RW', role: 'MID', label: 'Right Mid' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Striker 1' },
      { index: 10, pos: 'ST', role: 'FWD', label: 'Striker 2' },
    ],
  },
  '4-2-3-1': {
    name: '4-2-3-1 Modern',
    desc: 'Double pivot shielding defense with triple attacking creative line.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'LB', role: 'DEF', label: 'Left Back' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back (L)' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back (R)' },
      { index: 4, pos: 'RB', role: 'DEF', label: 'Right Back' },
      { index: 5, pos: 'CDM', role: 'MID', label: 'Pivot (L)' },
      { index: 6, pos: 'CDM', role: 'MID', label: 'Pivot (R)' },
      { index: 7, pos: 'CAM', role: 'MID', label: 'Central CAM' },
      { index: 8, pos: 'LW', role: 'FWD', label: 'Left Attacker' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Target Striker' },
      { index: 10, pos: 'RW', role: 'FWD', label: 'Right Attacker' },
    ],
  },
  '4-2-4': {
    name: '4-2-4 Vintage Brazil',
    desc: 'High-octane front-four blitz as perfected by 1958/1970 Brazil.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'LB', role: 'DEF', label: 'Left Back' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back (L)' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back (R)' },
      { index: 4, pos: 'RB', role: 'DEF', label: 'Right Back' },
      { index: 5, pos: 'CM', role: 'MID', label: 'Midfield Engine' },
      { index: 6, pos: 'CAM', role: 'MID', label: 'Deep Creator' },
      { index: 7, pos: 'LW', role: 'FWD', label: 'Left Wing' },
      { index: 8, pos: 'ST', role: 'FWD', label: 'Striker (L)' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Striker (R)' },
      { index: 10, pos: 'RW', role: 'FWD', label: 'Right Wing' },
    ],
  },
  '3-5-2': {
    name: '3-5-2 Wingback',
    desc: 'Dominant midfield numbers with lethal counter-attacking wingbacks.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'CB', role: 'DEF', label: 'Stopper (L)' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Sweeper / Libero' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Stopper (R)' },
      { index: 4, pos: 'LB', role: 'MID', label: 'Left Wingback' },
      { index: 5, pos: 'CDM', role: 'MID', label: 'Holding Mid' },
      { index: 6, pos: 'CM', role: 'MID', label: 'Central Mid' },
      { index: 7, pos: 'CAM', role: 'MID', label: 'Trequartista' },
      { index: 8, pos: 'RB', role: 'MID', label: 'Right Wingback' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Striker 1' },
      { index: 10, pos: 'ST', role: 'FWD', label: 'Striker 2' },
    ],
  },
  '5-3-2': {
    name: '5-3-2 Catenaccio',
    desc: 'Impenetrable defensive wall optimized for the 7–0 Clean Sheet feat.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'LB', role: 'DEF', label: 'Left Wingback' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back 1' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back 2' },
      { index: 4, pos: 'CB', role: 'DEF', label: 'Center Back 3' },
      { index: 5, pos: 'RB', role: 'DEF', label: 'Right Wingback' },
      { index: 6, pos: 'CDM', role: 'MID', label: 'Anchor Mid' },
      { index: 7, pos: 'CM', role: 'MID', label: 'Central Mid' },
      { index: 8, pos: 'CAM', role: 'MID', label: 'Playmaker' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Counter Striker 1' },
      { index: 10, pos: 'ST', role: 'FWD', label: 'Counter Striker 2' },
    ],
  },
  '4-5-1': {
    name: '4-5-1 Fortress',
    desc: 'Packed midfield locking the center pitch to suffocate opponents.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'LB', role: 'DEF', label: 'Left Back' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back (L)' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back (R)' },
      { index: 4, pos: 'RB', role: 'DEF', label: 'Right Back' },
      { index: 5, pos: 'LW', role: 'MID', label: 'Left Mid' },
      { index: 6, pos: 'CDM', role: 'MID', label: 'Defensive Mid' },
      { index: 7, pos: 'CM', role: 'MID', label: 'Box-to-Box Mid' },
      { index: 8, pos: 'CAM', role: 'MID', label: 'Playmaker' },
      { index: 9, pos: 'RW', role: 'MID', label: 'Right Mid' },
      { index: 10, pos: 'ST', role: 'FWD', label: 'Lone Striker' },
    ],
  },
  '3-4-3': {
    name: '3-4-3 Total Football',
    desc: 'Cruyff-inspired fluid attack with relentless pressing and width.',
    slots: [
      { index: 0, pos: 'GK', role: 'GK', label: 'Goalkeeper' },
      { index: 1, pos: 'CB', role: 'DEF', label: 'Center Back (L)' },
      { index: 2, pos: 'CB', role: 'DEF', label: 'Center Back (C)' },
      { index: 3, pos: 'CB', role: 'DEF', label: 'Center Back (R)' },
      { index: 4, pos: 'LB', role: 'MID', label: 'Left Mid' },
      { index: 5, pos: 'CM', role: 'MID', label: 'Central Mid 1' },
      { index: 6, pos: 'CM', role: 'MID', label: 'Central Mid 2' },
      { index: 7, pos: 'RB', role: 'MID', label: 'Right Mid' },
      { index: 8, pos: 'LW', role: 'FWD', label: 'Left Wing' },
      { index: 9, pos: 'ST', role: 'FWD', label: 'Center Forward' },
      { index: 10, pos: 'RW', role: 'FWD', label: 'Right Wing' },
    ],
  },
};

/**
 * Historical World Cup Database (34 Iconic World Cup Squads spanning 1950 - 2026)
 */
export const HISTORICAL_WORLD_CUP_SQUADS: HistoricalSquad[] = [
  {
    id: 'bra_1970',
    nation: 'Brazil',
    year: 1970,
    tournament: 'Mexico 1970',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 95,
    defAvg: 88,
    players: [
      { id: 'bra70_pele', name: 'Pelé', nation: 'Brazil', year: 1970, pos: 'ST', ovr: 97, att: 98, def: 54, isLegend: true, eraNote: 'Peak king of football with 4 goals & 6 assists in Mexico' },
      { id: 'bra70_jairzinho', name: 'Jairzinho', nation: 'Brazil', year: 1970, pos: 'RW', ovr: 94, att: 96, def: 60, isLegend: true, eraNote: 'Scored in every single World Cup match' },
      { id: 'bra70_rivelino', name: 'Rivelino', nation: 'Brazil', year: 1970, pos: 'LW', ovr: 93, att: 94, def: 62, isLegend: false, eraNote: 'Thunderbolt left-foot strikes and elastico' },
      { id: 'bra70_gerson', name: 'Gérson', nation: 'Brazil', year: 1970, pos: 'CM', ovr: 92, att: 92, def: 74, isLegend: false, eraNote: 'Brain of the 1970 midfield with laser long balls' },
      { id: 'bra70_tostao', name: 'Tostão', nation: 'Brazil', year: 1970, pos: 'CAM', ovr: 91, att: 92, def: 52, isLegend: false, eraNote: 'Unselfish false nine vision' },
      { id: 'bra70_clodoaldo', name: 'Clodoaldo', nation: 'Brazil', year: 1970, pos: 'CDM', ovr: 89, att: 82, def: 88, isLegend: false, eraNote: 'Iconic 4-man dribble before Carlos Alberto goal' },
      { id: 'bra70_calberto', name: 'Carlos Alberto', nation: 'Brazil', year: 1970, pos: 'RB', ovr: 95, att: 89, def: 93, isLegend: true, eraNote: 'Capita with the greatest World Cup team goal ever' },
      { id: 'bra70_brito', name: 'Brito', nation: 'Brazil', year: 1970, pos: 'CB', ovr: 88, att: 50, def: 90, isLegend: false, eraNote: 'Commanding aerial stopper' },
      { id: 'bra70_everaldo', name: 'Everaldo', nation: 'Brazil', year: 1970, pos: 'LB', ovr: 87, att: 76, def: 88, isLegend: false, eraNote: 'Disciplined defensive flank anchor' },
      { id: 'bra70_piazza', name: 'Wilson Piazza', nation: 'Brazil', year: 1970, pos: 'CB', ovr: 88, att: 62, def: 89, isLegend: false, eraNote: 'Versatile defensive stalwart in Mexico' },
      { id: 'bra70_felix', name: 'Félix', nation: 'Brazil', year: 1970, pos: 'GK', ovr: 86, att: 30, def: 88, isLegend: false, eraNote: 'Crucial saves in Mexico heat' },
    ],
  },
  {
    id: 'arg_1986',
    nation: 'Argentina',
    year: 1986,
    tournament: 'Mexico 1986',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 94,
    defAvg: 89,
    players: [
      { id: 'arg86_maradona', name: 'Diego Maradona', nation: 'Argentina', year: 1986, pos: 'CAM', ovr: 98, att: 99, def: 58, isLegend: true, eraNote: 'Most dominant solo World Cup campaign in history (Goal of Century)' },
      { id: 'arg86_valdano', name: 'Jorge Valdano', nation: 'Argentina', year: 1986, pos: 'ST', ovr: 91, att: 92, def: 52, isLegend: false, eraNote: '4 goals including the final second against Germany' },
      { id: 'arg86_burruchaga', name: 'Jorge Burruchaga', nation: 'Argentina', year: 1986, pos: 'CM', ovr: 90, att: 89, def: 75, isLegend: false, eraNote: 'Scored the 84th minute World Cup-winning breakaway' },
      { id: 'arg86_ruggeri', name: 'Oscar Ruggeri', nation: 'Argentina', year: 1986, pos: 'CB', ovr: 92, att: 54, def: 94, isLegend: true, eraNote: 'El Cabezón, fearsome aerial dominator' },
      { id: 'arg86_brown', name: 'José Luis Brown', nation: 'Argentina', year: 1986, pos: 'CB', ovr: 88, att: 56, def: 90, isLegend: false, eraNote: 'Scored in final with dislocated shoulder' },
      { id: 'arg86_batista', name: 'Sergio Batista', nation: 'Argentina', year: 1986, pos: 'CDM', ovr: 88, att: 68, def: 89, isLegend: false, eraNote: 'Tactical anchor of Bilardo 3-5-2' },
      { id: 'arg86_cuciuffo', name: 'José Luis Cuciuffo', nation: 'Argentina', year: 1986, pos: 'RB', ovr: 87, att: 70, def: 88, isLegend: false, eraNote: 'Tenacious man-marker' },
      { id: 'arg86_olarticoechea', name: 'Julio Olarticoechea', nation: 'Argentina', year: 1986, pos: 'LB', ovr: 87, att: 74, def: 87, isLegend: false, eraNote: 'The Vasquito line clearance against England' },
      { id: 'arg86_pumpido', name: 'Nery Pumpido', nation: 'Argentina', year: 1986, pos: 'GK', ovr: 87, att: 30, def: 89, isLegend: false, eraNote: 'Solid presence behind 3-man defense' },
    ],
  },
  {
    id: 'ita_1982',
    nation: 'Italy',
    year: 1982,
    tournament: 'Spain 1982',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 93,
    defAvg: 95,
    players: [
      { id: 'ita82_rossi', name: 'Paolo Rossi', nation: 'Italy', year: 1982, pos: 'ST', ovr: 95, att: 97, def: 48, isLegend: true, eraNote: 'Golden Boot & Ball with hat-trick vs Brazil' },
      { id: 'ita82_conti', name: 'Bruno Conti', nation: 'Italy', year: 1982, pos: 'RW', ovr: 93, att: 94, def: 66, isLegend: false, eraNote: 'Marauder of the right wing who set up the final' },
      { id: 'ita82_tardelli', name: 'Marco Tardelli', nation: 'Italy', year: 1982, pos: 'CM', ovr: 92, att: 90, def: 86, isLegend: false, eraNote: 'Iconic screaming goal celebration in the final' },
      { id: 'ita82_antognoni', name: 'Giancarlo Antognoni', nation: 'Italy', year: 1982, pos: 'CAM', ovr: 91, att: 91, def: 64, isLegend: false, eraNote: 'Regista visionary playmaker' },
      { id: 'ita82_orioli', name: 'Gabriele Oriali', nation: 'Italy', year: 1982, pos: 'CDM', ovr: 89, att: 65, def: 90, isLegend: false, eraNote: 'Tireless midfield destroyer' },
      { id: 'ita82_scirea', name: 'Gaetano Scirea', nation: 'Italy', year: 1982, pos: 'CB', ovr: 96, att: 74, def: 97, isLegend: true, eraNote: 'The greatest gentleman sweeper in World Cup history' },
      { id: 'ita82_collovati', name: 'Fulvio Collovati', nation: 'Italy', year: 1982, pos: 'CB', ovr: 90, att: 50, def: 92, isLegend: false, eraNote: 'Insurmountable man-marker' },
      { id: 'ita82_bergomi', name: 'Giuseppe Bergomi', nation: 'Italy', year: 1982, pos: 'RB', ovr: 90, att: 72, def: 92, isLegend: false, eraNote: '18-year-old prodigy pocketing Rummenigge' },
      { id: 'ita82_cabrini', name: 'Antonio Cabrini', nation: 'Italy', year: 1982, pos: 'LB', ovr: 93, att: 86, def: 91, isLegend: true, eraNote: 'Bell Antonio, premier attacking left-back' },
      { id: 'ita82_zoff', name: 'Dino Zoff', nation: 'Italy', year: 1982, pos: 'GK', ovr: 95, att: 30, def: 97, isLegend: true, eraNote: '40-year-old captain with miraculous goal-line save vs Brazil' },
    ],
  },
  {
    id: 'ger_1974',
    nation: 'West Germany',
    year: 1974,
    tournament: 'West Germany 1974',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 93,
    defAvg: 96,
    players: [
      { id: 'ger74_beckenbauer', name: 'Franz Beckenbauer', nation: 'West Germany', year: 1974, pos: 'CB', ovr: 97, att: 84, def: 98, isLegend: true, eraNote: 'Der Kaiser, invented and perfected the attacking Libero' },
      { id: 'ger74_muller', name: 'Gerd Müller', nation: 'West Germany', year: 1974, pos: 'ST', ovr: 96, att: 98, def: 44, isLegend: true, eraNote: 'Der Bomber, deadly poacher who scored the final winner' },
      { id: 'ger74_overath', name: 'Wolfgang Overath', nation: 'West Germany', year: 1974, pos: 'CM', ovr: 92, att: 91, def: 74, isLegend: false, eraNote: 'Exquisite midfield metronome' },
      { id: 'ger74_breitner', name: 'Paul Breitner', nation: 'West Germany', year: 1974, pos: 'LB', ovr: 93, att: 88, def: 90, isLegend: true, eraNote: 'Rocket shots and ice-cold penalty vs Cruyff' },
      { id: 'ger74_vogts', name: 'Berti Vogts', nation: 'West Germany', year: 1974, pos: 'RB', ovr: 93, att: 68, def: 95, isLegend: true, eraNote: 'Der Terrier, neutralized Johan Cruyff in Munich' },
      { id: 'ger74_schwarzenbeck', name: 'Georg Schwarzenbeck', nation: 'West Germany', year: 1974, pos: 'CB', ovr: 90, att: 55, def: 92, isLegend: false, eraNote: 'The rock-solid bodyguard alongside Beckenbauer' },
      { id: 'ger74_bonhof', name: 'Rainer Bonhof', nation: 'West Germany', year: 1974, pos: 'CDM', ovr: 90, att: 82, def: 89, isLegend: false, eraNote: 'Set up Gerd Müller with dazzling byline cutback' },
      { id: 'ger74_hoeness', name: 'Uli Hoeness', nation: 'West Germany', year: 1974, pos: 'RW', ovr: 89, att: 91, def: 60, isLegend: false, eraNote: 'Blistering speed down the flanks' },
      { id: 'ger74_grabowski', name: 'Jürgen Grabowski', nation: 'West Germany', year: 1974, pos: 'LW', ovr: 88, att: 89, def: 58, isLegend: false, eraNote: 'Wily winger on his 30th birthday' },
      { id: 'ger74_maier', name: 'Sepp Maier', nation: 'West Germany', year: 1974, pos: 'GK', ovr: 94, att: 30, def: 96, isLegend: true, eraNote: 'Die Katze von Anzing, unbeatable in the rain' },
    ],
  },
  {
    id: 'fra_1998',
    nation: 'France',
    year: 1998,
    tournament: 'France 1998',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 91,
    defAvg: 97,
    players: [
      { id: 'fra98_zidane', name: 'Zinedine Zidane', nation: 'France', year: 1998, pos: 'CAM', ovr: 96, att: 97, def: 66, isLegend: true, eraNote: 'Two headed goals in the final against Brazil' },
      { id: 'fra98_deschamps', name: 'Didier Deschamps', nation: 'France', year: 1998, pos: 'CDM', ovr: 91, att: 72, def: 92, isLegend: false, eraNote: 'The water-carrier general and captain' },
      { id: 'fra98_thuram', name: 'Lilian Thuram', nation: 'France', year: 1998, pos: 'RB', ovr: 94, att: 78, def: 96, isLegend: true, eraNote: 'Two legendary comeback goals in semifinal vs Croatia' },
      { id: 'fra98_blanc', name: 'Laurent Blanc', nation: 'France', year: 1998, pos: 'CB', ovr: 93, att: 70, def: 94, isLegend: false, eraNote: 'First Golden Goal in World Cup history vs Paraguay' },
      { id: 'fra98_desailly', name: 'Marcel Desailly', nation: 'France', year: 1998, pos: 'CB', ovr: 94, att: 65, def: 96, isLegend: true, eraNote: 'The Rock, immense physical defending' },
      { id: 'fra98_lizarazu', name: 'Bixente Lizarazu', nation: 'France', year: 1998, pos: 'LB', ovr: 92, att: 86, def: 91, isLegend: false, eraNote: 'Relentless overlaps and ball recovery' },
      { id: 'fra98_henry', name: 'Thierry Henry', nation: 'France', year: 1998, pos: 'LW', ovr: 90, att: 92, def: 50, isLegend: false, eraNote: 'Youthful dynamo with 3 World Cup goals' },
      { id: 'fra98_djorkaeff', name: 'Youri Djorkaeff', nation: 'France', year: 1998, pos: 'RW', ovr: 90, att: 91, def: 60, isLegend: false, eraNote: 'The Snake, key assist to Petit in final' },
      { id: 'fra98_guivarch', name: 'Stéphane Guivarc’h', nation: 'France', year: 1998, pos: 'ST', ovr: 85, att: 86, def: 48, isLegend: false, eraNote: 'Hardworking target man occupying center-backs' },
      { id: 'fra98_barthez', name: 'Fabien Barthez', nation: 'France', year: 1998, pos: 'GK', ovr: 93, att: 40, def: 95, isLegend: true, eraNote: 'Lev Yashin Award, conceded only 2 goals all tournament' },
    ],
  },
  {
    id: 'esp_2010',
    nation: 'Spain',
    year: 2010,
    tournament: 'South Africa 2010',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 93,
    defAvg: 97,
    players: [
      { id: 'esp10_iniesta', name: 'Andrés Iniesta', nation: 'Spain', year: 2010, pos: 'CM', ovr: 96, att: 96, def: 74, isLegend: true, eraNote: '116th minute World Cup-winning volley in Johannesburg' },
      { id: 'esp10_xavi', name: 'Xavi Hernández', nation: 'Spain', year: 2010, pos: 'CM', ovr: 96, att: 95, def: 78, isLegend: true, eraNote: 'Master of Tiki-Taka with 89% tournament pass accuracy' },
      { id: 'esp10_villa', name: 'David Villa', nation: 'Spain', year: 2010, pos: 'ST', ovr: 94, att: 96, def: 46, isLegend: true, eraNote: 'Silver Boot with 5 clutch winning goals' },
      { id: 'esp10_busquets', name: 'Sergio Busquets', nation: 'Spain', year: 2010, pos: 'CDM', ovr: 92, att: 80, def: 93, isLegend: false, eraNote: 'Anchor making the whole team flow effortlessly' },
      { id: 'esp10_xalbi', name: 'Xabi Alonso', nation: 'Spain', year: 2010, pos: 'CDM', ovr: 92, att: 88, def: 90, isLegend: false, eraNote: 'Long-range laser passing and bravery in the final' },
      { id: 'esp10_ramos', name: 'Sergio Ramos', nation: 'Spain', year: 2010, pos: 'RB', ovr: 94, att: 84, def: 94, isLegend: true, eraNote: 'Unstoppable physical right-back performances' },
      { id: 'esp10_puyol', name: 'Carles Puyol', nation: 'Spain', year: 2010, pos: 'CB', ovr: 95, att: 60, def: 97, isLegend: true, eraNote: 'Bullet header vs Germany to reach the final' },
      { id: 'esp10_pique', name: 'Gerard Piqué', nation: 'Spain', year: 2010, pos: 'CB', ovr: 92, att: 66, def: 93, isLegend: false, eraNote: 'Elegant ball-playing central defender' },
      { id: 'esp10_capdevila', name: 'Joan Capdevila', nation: 'Spain', year: 2010, pos: 'LB', ovr: 88, att: 76, def: 89, isLegend: false, eraNote: 'Played every single minute of the championship' },
      { id: 'esp10_casillas', name: 'Iker Casillas', nation: 'Spain', year: 2010, pos: 'GK', ovr: 96, att: 30, def: 98, isLegend: true, eraNote: 'Golden Glove with iconic toe-save against Robben' },
    ],
  },
  {
    id: 'ned_1974',
    nation: 'Netherlands',
    year: 1974,
    tournament: 'West Germany 1974',
    eraBadge: '🥈 FINALISTS',
    attAvg: 96,
    defAvg: 88,
    players: [
      { id: 'ned74_cruyff', name: 'Johan Cruyff', nation: 'Netherlands', year: 1974, pos: 'CAM', ovr: 98, att: 99, def: 64, isLegend: true, eraNote: 'Conductor of Total Football and the immortal Cruyff Turn' },
      { id: 'ned74_neeskens', name: 'Johan Neeskens', nation: 'Netherlands', year: 1974, pos: 'CM', ovr: 93, att: 92, def: 86, isLegend: true, eraNote: 'Johan the Second, ferocious presser with 5 goals' },
      { id: 'ned74_rensenbrink', name: 'Rob Rensenbrink', nation: 'Netherlands', year: 1974, pos: 'LW', ovr: 92, att: 93, def: 58, isLegend: false, eraNote: 'Snake man dribbler down the left wing' },
      { id: 'ned74_rep', name: 'Johnny Rep', nation: 'Netherlands', year: 1974, pos: 'RW', ovr: 90, att: 91, def: 55, isLegend: false, eraNote: 'All-time Dutch World Cup top scorer' },
      { id: 'ned74_vande', name: 'Wim van Hanegem', nation: 'Netherlands', year: 1974, pos: 'CM', ovr: 91, att: 90, def: 75, isLegend: false, eraNote: 'De Kromme, left-foot curve master' },
      { id: 'ned74_jansen', name: 'Wim Jansen', nation: 'Netherlands', year: 1974, pos: 'CDM', ovr: 88, att: 74, def: 88, isLegend: false, eraNote: 'Quiet midfield protector' },
      { id: 'ned74_krol', name: 'Ruud Krol', nation: 'Netherlands', year: 1974, pos: 'LB', ovr: 94, att: 86, def: 93, isLegend: true, eraNote: 'Thunderbolt goal vs Argentina and modern full-back pioneer' },
      { id: 'ned74_haan', name: 'Arie Haan', nation: 'Netherlands', year: 1974, pos: 'CB', ovr: 90, att: 80, def: 90, isLegend: false, eraNote: 'Midfielder deployed as sweeping central defender' },
      { id: 'ned74_suurbier', name: 'Wim Suurbier', nation: 'Netherlands', year: 1974, pos: 'RB', ovr: 89, att: 84, def: 88, isLegend: false, eraNote: 'Endless stamina bombing up and down' },
      { id: 'ned74_jongbloed', name: 'Jan Jongbloed', nation: 'Netherlands', year: 1974, pos: 'GK', ovr: 85, att: 45, def: 86, isLegend: false, eraNote: 'Bare-handed sweeper-keeper wearing jersey number 8' },
    ],
  },
  {
    id: 'bra_2002',
    nation: 'Brazil',
    year: 2002,
    tournament: 'Korea/Japan 2002',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 97,
    defAvg: 89,
    players: [
      { id: 'bra02_ronaldo', name: 'Ronaldo', nation: 'Brazil', year: 2002, pos: 'ST', ovr: 98, att: 99, def: 42, isLegend: true, eraNote: 'O Fenômeno with 8 goals and both in the final vs Kahn' },
      { id: 'bra02_rivaldo', name: 'Rivaldo', nation: 'Brazil', year: 2002, pos: 'CAM', ovr: 95, att: 96, def: 60, isLegend: true, eraNote: '5 tournament goals and dummy of the decade in final' },
      { id: 'bra02_ronaldinho', name: 'Ronaldinho', nation: 'Brazil', year: 2002, pos: 'LW', ovr: 94, att: 95, def: 55, isLegend: true, eraNote: '40-yard free kick lob over Seaman vs England' },
      { id: 'bra02_kleberson', name: 'Kléberson', nation: 'Brazil', year: 2002, pos: 'CM', ovr: 88, att: 84, def: 82, isLegend: false, eraNote: 'Dynamic engine unlocking the 3 Rs' },
      { id: 'bra02_gilberto', name: 'Gilberto Silva', nation: 'Brazil', year: 2002, pos: 'CDM', ovr: 90, att: 70, def: 92, isLegend: false, eraNote: 'The Invisible Wall in front of back three' },
      { id: 'bra02_rcarlos', name: 'Roberto Carlos', nation: 'Brazil', year: 2002, pos: 'LB', ovr: 95, att: 92, def: 91, isLegend: true, eraNote: 'Thunderous free kick and endless left-wing power' },
      { id: 'bra02_cafu', name: 'Cafu', nation: 'Brazil', year: 2002, pos: 'RB', ovr: 95, att: 90, def: 92, isLegend: true, eraNote: 'Capitão who played in 3 consecutive World Cup finals' },
      { id: 'bra02_lucio', name: 'Lúcio', nation: 'Brazil', year: 2002, pos: 'CB', ovr: 92, att: 72, def: 93, isLegend: false, eraNote: 'Rampaging center-back runs and goal-line stops' },
      { id: 'bra02_edmilson', name: 'Edmílson', nation: 'Brazil', year: 2002, pos: 'CB', ovr: 88, att: 65, def: 89, isLegend: false, eraNote: 'Sensational bicycle kick goal vs Costa Rica' },
      { id: 'bra02_marcos', name: 'Marcos', nation: 'Brazil', year: 2002, pos: 'GK', ovr: 90, att: 30, def: 92, isLegend: false, eraNote: 'Saint Marcos with critical point-blank saves in final' },
    ],
  },
  {
    id: 'arg_2022',
    nation: 'Argentina',
    year: 2022,
    tournament: 'Qatar 2022',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 95,
    defAvg: 91,
    players: [
      { id: 'arg22_messi', name: 'Lionel Messi', nation: 'Argentina', year: 2022, pos: 'CAM', ovr: 98, att: 99, def: 52, isLegend: true, eraNote: 'Golden Ball with 7 goals, 3 assists, and World Cup coronation' },
      { id: 'arg22_alvarez', name: 'Julián Álvarez', nation: 'Argentina', year: 2022, pos: 'ST', ovr: 92, att: 94, def: 64, isLegend: false, eraNote: 'La Araña with 4 goals including 60m solo run vs Croatia' },
      { id: 'arg22_dimaria', name: 'Ángel Di María', nation: 'Argentina', year: 2022, pos: 'RW', ovr: 93, att: 94, def: 65, isLegend: true, eraNote: 'Masterclass in the final with penalty earned and team goal' },
      { id: 'arg22_enzo', name: 'Enzo Fernández', nation: 'Argentina', year: 2022, pos: 'CM', ovr: 91, att: 90, def: 84, isLegend: false, eraNote: 'Best Young Player with curler vs Mexico' },
      { id: 'arg22_macallister', name: 'Alexis Mac Allister', nation: 'Argentina', year: 2022, pos: 'CM', ovr: 90, att: 89, def: 80, isLegend: false, eraNote: 'Silky transitions and assist for Di Maria goal' },
      { id: 'arg22_depaul', name: 'Rodrigo De Paul', nation: 'Argentina', year: 2022, pos: 'CDM', ovr: 89, att: 78, def: 88, isLegend: false, eraNote: 'Fierce work rate and midfield guardian' },
      { id: 'arg22_romero', name: 'Cristian Romero', nation: 'Argentina', year: 2022, pos: 'CB', ovr: 91, att: 54, def: 93, isLegend: false, eraNote: 'Cuti, dominant tackle accuracy in knockouts' },
      { id: 'arg22_otamendi', name: 'Nicolás Otamendi', nation: 'Argentina', year: 2022, pos: 'CB', ovr: 89, att: 56, def: 90, isLegend: false, eraNote: 'Warrior center-back winning 100% of tournament headers' },
      { id: 'arg22_molina', name: 'Nahuel Molina', nation: 'Argentina', year: 2022, pos: 'RB', ovr: 88, att: 84, def: 87, isLegend: false, eraNote: 'Opener vs Netherlands from Messi no-look pass' },
      { id: 'arg22_acuna', name: 'Marcos Acuña', nation: 'Argentina', year: 2022, pos: 'LB', ovr: 88, att: 82, def: 88, isLegend: false, eraNote: 'Tenacious physical flank defense' },
      { id: 'arg22_dibu', name: 'Emiliano Martínez', nation: 'Argentina', year: 2022, pos: 'GK', ovr: 95, att: 35, def: 97, isLegend: true, eraNote: '123rd min leg save vs Kolo Muani and penalty king' },
    ],
  },
  {
    id: 'ger_2014',
    nation: 'Germany',
    year: 2014,
    tournament: 'Brazil 2014',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 95,
    defAvg: 94,
    players: [
      { id: 'ger14_muller', name: 'Thomas Müller', nation: 'Germany', year: 2014, pos: 'CAM', ovr: 94, att: 95, def: 65, isLegend: true, eraNote: 'Silver Boot with 5 goals and Raumdeuter movement' },
      { id: 'ger14_klose', name: 'Miroslav Klose', nation: 'Germany', year: 2014, pos: 'ST', ovr: 90, att: 93, def: 48, isLegend: true, eraNote: 'Broke all-time World Cup record with 16th goal in 7-1' },
      { id: 'ger14_kroos', name: 'Toni Kroos', nation: 'Germany', year: 2014, pos: 'CM', ovr: 94, att: 94, def: 80, isLegend: true, eraNote: 'Midfield sniper with 4 assists and 2 goals in 69 seconds' },
      { id: 'ger14_schweinsteiger', name: 'Bastian Schweinsteiger', nation: 'Germany', year: 2014, pos: 'CDM', ovr: 93, att: 84, def: 93, isLegend: true, eraNote: 'Bleeding hero of the final running 15km' },
      { id: 'ger14_ozil', name: 'Mesut Özil', nation: 'Germany', year: 2014, pos: 'LW', ovr: 91, att: 92, def: 52, isLegend: false, eraNote: 'Chance-creation machine on the wing' },
      { id: 'ger14_lahm', name: 'Philipp Lahm', nation: 'Germany', year: 2014, pos: 'RB', ovr: 96, att: 86, def: 96, isLegend: true, eraNote: 'Captain with surgical tackling and zero bookings' },
      { id: 'ger14_hummels', name: 'Mats Hummels', nation: 'Germany', year: 2014, pos: 'CB', ovr: 93, att: 72, def: 94, isLegend: false, eraNote: 'Winning header vs France and defensive rock' },
      { id: 'ger14_boateng', name: 'Jérôme Boateng', nation: 'Germany', year: 2014, pos: 'CB', ovr: 92, att: 68, def: 93, isLegend: false, eraNote: 'Man of the Match in the Maracanã final' },
      { id: 'ger14_howedes', name: 'Benedikt Höwedes', nation: 'Germany', year: 2014, pos: 'LB', ovr: 88, att: 68, def: 90, isLegend: false, eraNote: 'Center-back who played every minute at left-back' },
      { id: 'ger14_neuer', name: 'Manuel Neuer', nation: 'Germany', year: 2014, pos: 'GK', ovr: 97, att: 55, def: 98, isLegend: true, eraNote: 'Golden Glove redefining the Sweeper-Keeper role' },
    ],
  },
  {
    id: 'eng_1966',
    nation: 'England',
    year: 1966,
    tournament: 'England 1966',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 93,
    defAvg: 94,
    players: [
      { id: 'eng66_charlton', name: 'Bobby Charlton', nation: 'England', year: 1966, pos: 'CAM', ovr: 96, att: 97, def: 68, isLegend: true, eraNote: 'Golden Ball with 2 semifinal rocket goals vs Portugal' },
      { id: 'eng66_hurst', name: 'Geoff Hurst', nation: 'England', year: 1966, pos: 'ST', ovr: 93, att: 95, def: 46, isLegend: true, eraNote: 'Only hat-trick in a World Cup final until 2022' },
      { id: 'eng66_hunt', name: 'Roger Hunt', nation: 'England', year: 1966, pos: 'ST', ovr: 90, att: 91, def: 52, isLegend: false, eraNote: '3 goals in group stage' },
      { id: 'eng66_ball', name: 'Alan Ball', nation: 'England', year: 1966, pos: 'RW', ovr: 91, att: 89, def: 75, isLegend: false, eraNote: 'Man of the Match in final with boundless running' },
      { id: 'eng66_stiles', name: 'Nobby Stiles', nation: 'England', year: 1966, pos: 'CDM', ovr: 90, att: 60, def: 92, isLegend: false, eraNote: 'Toothless midfield bulldog neutralizing Eusébio' },
      { id: 'eng66_peters', name: 'Martin Peters', nation: 'England', year: 1966, pos: 'LW', ovr: 90, att: 90, def: 72, isLegend: false, eraNote: 'Ten years ahead of his time, scored in final' },
      { id: 'eng66_moore', name: 'Bobby Moore', nation: 'England', year: 1966, pos: 'CB', ovr: 97, att: 76, def: 98, isLegend: true, eraNote: 'Captain supreme, Pelé described him as best defender ever' },
      { id: 'eng66_jackcharlton', name: 'Jack Charlton', nation: 'England', year: 1966, pos: 'CB', ovr: 90, att: 54, def: 92, isLegend: false, eraNote: 'Uncompromising aerial giant' },
      { id: 'eng66_wilson', name: 'Ray Wilson', nation: 'England', year: 1966, pos: 'LB', ovr: 90, att: 78, def: 91, isLegend: false, eraNote: 'Quickest left-back in English football' },
      { id: 'eng66_cohen', name: 'George Cohen', nation: 'England', year: 1966, pos: 'RB', ovr: 89, att: 80, def: 90, isLegend: false, eraNote: 'Overlapping right-back pioneer' },
      { id: 'eng66_banks', name: 'Gordon Banks', nation: 'England', year: 1966, pos: 'GK', ovr: 96, att: 30, def: 97, isLegend: true, eraNote: 'Banks of England, 442 mins without conceding a goal' },
    ],
  },
  {
    id: 'ita_2006',
    nation: 'Italy',
    year: 2006,
    tournament: 'Germany 2006',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 90,
    defAvg: 98,
    players: [
      { id: 'ita06_cannavaro', name: 'Fabio Cannavaro', nation: 'Italy', year: 2006, pos: 'CB', ovr: 97, att: 52, def: 99, isLegend: true, eraNote: 'Il Muro di Berlino, won Ballon d’Or for pure defending' },
      { id: 'ita06_buffon', name: 'Gianluigi Buffon', nation: 'Italy', year: 2006, pos: 'GK', ovr: 97, att: 30, def: 99, isLegend: true, eraNote: 'Yashin Award with 5 clean sheets, conceded 0 open play goals' },
      { id: 'ita06_pirlo', name: 'Andrea Pirlo', nation: 'Italy', year: 2006, pos: 'CM', ovr: 95, att: 94, def: 78, isLegend: true, eraNote: 'Bronze Ball with no-look assist vs Germany in 119th min' },
      { id: 'ita06_totti', name: 'Francesco Totti', nation: 'Italy', year: 2006, pos: 'CAM', ovr: 92, att: 93, def: 58, isLegend: false, eraNote: '4 tournament assists and ice-cold 95th min penalty vs Aus' },
      { id: 'ita06_gattuso', name: 'Gennaro Gattuso', nation: 'Italy', year: 2006, pos: 'CDM', ovr: 91, att: 62, def: 93, isLegend: false, eraNote: 'Ringhio warrior, tackled anything that moved' },
      { id: 'ita06_zambrotta', name: 'Gianluca Zambrotta', nation: 'Italy', year: 2006, pos: 'RB', ovr: 93, att: 86, def: 93, isLegend: true, eraNote: 'Thunderbolt goal vs Ukraine and line-clearance' },
      { id: 'ita06_grosso', name: 'Fabio Grosso', nation: 'Italy', year: 2006, pos: 'LB', ovr: 91, att: 88, def: 89, isLegend: true, eraNote: 'Curler vs Germany in 119th min and winning penalty in final' },
      { id: 'ita06_materazzi', name: 'Marco Materazzi', nation: 'Italy', year: 2006, pos: 'CB', ovr: 89, att: 68, def: 91, isLegend: false, eraNote: 'Scored equalizer in final vs France' },
      { id: 'ita06_toni', name: 'Luca Toni', nation: 'Italy', year: 2006, pos: 'ST', ovr: 89, att: 91, def: 45, isLegend: false, eraNote: 'Target man with brace against Ukraine' },
    ],
  },
  {
    id: 'por_1966',
    nation: 'Portugal',
    year: 1966,
    tournament: 'England 1966',
    eraBadge: '🥉 3RD PLACE',
    attAvg: 95,
    defAvg: 87,
    players: [
      { id: 'por66_eusebio', name: 'Eusébio', nation: 'Portugal', year: 1966, pos: 'ST', ovr: 98, att: 99, def: 50, isLegend: true, eraNote: 'Black Panther with 9 tournament goals including 4 vs DPR Korea' },
      { id: 'por66_coluna', name: 'Mário Coluna', nation: 'Portugal', year: 1966, pos: 'CM', ovr: 92, att: 91, def: 78, isLegend: false, eraNote: 'O Monstro Sagrado, captain and midfield brain' },
      { id: 'por66_simoes', name: 'António Simões', nation: 'Portugal', year: 1966, pos: 'LW', ovr: 90, att: 91, def: 60, isLegend: false, eraNote: 'Pocket-sized winger with devastating crosses' },
      { id: 'por66_torres', name: 'José Torres', nation: 'Portugal', year: 1966, pos: 'ST', ovr: 89, att: 90, def: 48, isLegend: false, eraNote: 'Towering header specialist with 3 goals' },
      { id: 'por66_graca', name: 'Jaime Graça', nation: 'Portugal', year: 1966, pos: 'CDM', ovr: 88, att: 76, def: 88, isLegend: false, eraNote: 'Box-to-box engine in 5-3 win' },
      { id: 'por66_vicente', name: 'Vicente Lucas', nation: 'Portugal', year: 1966, pos: 'CB', ovr: 89, att: 50, def: 91, isLegend: false, eraNote: 'Fair play stopper who kept Pelé quiet' },
      { id: 'por66_morais', name: 'João Morais', nation: 'Portugal', year: 1966, pos: 'RB', ovr: 87, att: 78, def: 87, isLegend: false, eraNote: 'Fierce tackling full-back' },
      { id: 'por66_hilario', name: 'Hilário', nation: 'Portugal', year: 1966, pos: 'LB', ovr: 87, att: 76, def: 88, isLegend: false, eraNote: 'Mozambican rock on the left flank' },
      { id: 'por66_carvalho', name: 'Joaquim Carvalho', nation: 'Portugal', year: 1966, pos: 'GK', ovr: 86, att: 30, def: 88, isLegend: false, eraNote: 'Athletic shot-stopper' },
    ],
  },
  {
    id: 'hun_1954',
    nation: 'Hungary',
    year: 1954,
    tournament: 'Switzerland 1954',
    eraBadge: '🥈 MAGICAL MAGYARS',
    attAvg: 98,
    defAvg: 87,
    players: [
      { id: 'hun54_puskas', name: 'Ferenc Puskás', nation: 'Hungary', year: 1954, pos: 'ST', ovr: 98, att: 99, def: 48, isLegend: true, eraNote: 'The Galloping Major with unstoppable left-foot cannon' },
      { id: 'hun54_kocsis', name: 'Sándor Kocsis', nation: 'Hungary', year: 1954, pos: 'ST', ovr: 96, att: 98, def: 46, isLegend: true, eraNote: 'The Golden Head with 11 goals in 5 games (2.2 goals/game)' },
      { id: 'hun54_hidegkuti', name: 'Nándor Hidegkuti', nation: 'Hungary', year: 1954, pos: 'CAM', ovr: 94, att: 95, def: 62, isLegend: true, eraNote: 'The original Deep-Lying Center Forward (False 9)' },
      { id: 'hun54_bozsik', name: 'József Bozsik', nation: 'Hungary', year: 1954, pos: 'CM', ovr: 93, att: 91, def: 82, isLegend: false, eraNote: 'Supreme passing orchestrator' },
      { id: 'hun54_czibor', name: 'Zoltán Czibor', nation: 'Hungary', year: 1954, pos: 'LW', ovr: 92, att: 94, def: 55, isLegend: false, eraNote: 'Crazy Bird winger who scored in the final' },
      { id: 'hun54_toth', name: 'József Tóth', nation: 'Hungary', year: 1954, pos: 'RW', ovr: 89, att: 90, def: 54, isLegend: false, eraNote: 'Dynamic crossing wide threat' },
      { id: 'hun54_zakarias', name: 'József Zakariás', nation: 'Hungary', year: 1954, pos: 'CDM', ovr: 88, att: 68, def: 90, isLegend: false, eraNote: 'Tactical destroyer dropping into backline' },
      { id: 'hun54_lorant', name: 'Gyula Lóránt', nation: 'Hungary', year: 1954, pos: 'CB', ovr: 89, att: 52, def: 91, isLegend: false, eraNote: 'Central defensive general' },
      { id: 'hun54_lantos', name: 'Mihály Lantos', nation: 'Hungary', year: 1954, pos: 'LB', ovr: 89, att: 84, def: 88, isLegend: false, eraNote: 'Free kick power specialist' },
      { id: 'hun54_buzanszky', name: 'Jenő Buzánszky', nation: 'Hungary', year: 1954, pos: 'RB', ovr: 88, att: 78, def: 88, isLegend: false, eraNote: 'Only player not from Budapest clubs' },
      { id: 'hun54_grosics', name: 'Gyula Grosics', nation: 'Hungary', year: 1954, pos: 'GK', ovr: 93, att: 42, def: 94, isLegend: true, eraNote: 'Black Panther pioneer of the Sweeper-Keeper' },
    ],
  },
  {
    id: 'cro_1998',
    nation: 'Croatia',
    year: 1998,
    tournament: 'France 1998',
    eraBadge: '🥉 3RD PLACE',
    attAvg: 93,
    defAvg: 88,
    players: [
      { id: 'cro98_suker', name: 'Davor Šuker', nation: 'Croatia', year: 1998, pos: 'ST', ovr: 95, att: 97, def: 42, isLegend: true, eraNote: 'Golden Boot with 6 goals in Croatia debut World Cup' },
      { id: 'cro98_boban', name: 'Zvonimir Boban', nation: 'Croatia', year: 1998, pos: 'CAM', ovr: 92, att: 92, def: 68, isLegend: false, eraNote: 'Captain and artistic midfielder' },
      { id: 'cro98_prosinecki', name: 'Robert Prosinečki', nation: 'Croatia', year: 1998, pos: 'CM', ovr: 92, att: 93, def: 64, isLegend: false, eraNote: 'Sensational dribbling and free kick goal' },
      { id: 'cro98_asanoic', name: 'Aljoša Asanović', nation: 'Croatia', year: 1998, pos: 'CM', ovr: 89, att: 88, def: 72, isLegend: false, eraNote: 'Sublime chip assist to Šuker vs France' },
      { id: 'cro98_stanic', name: 'Mario Stanić', nation: 'Croatia', year: 1998, pos: 'RW', ovr: 88, att: 88, def: 70, isLegend: false, eraNote: 'Scored Croatia first ever World Cup goal' },
      { id: 'cro98_jarni', name: 'Robert Jarni', nation: 'Croatia', year: 1998, pos: 'LB', ovr: 91, att: 89, def: 88, isLegend: true, eraNote: 'Laser long shot goal vs Germany in 3-0 quarterfinal' },
      { id: 'cro98_stimac', name: 'Igor Štimac', nation: 'Croatia', year: 1998, pos: 'CB', ovr: 89, att: 54, def: 90, isLegend: false, eraNote: 'Fierce tackling central pillar' },
      { id: 'cro98_bilic', name: 'Slaven Bilić', nation: 'Croatia', year: 1998, pos: 'CB', ovr: 89, att: 55, def: 90, isLegend: false, eraNote: 'Rugged defensive leader' },
      { id: 'cro98_simic', name: 'Dario Šimić', nation: 'Croatia', year: 1998, pos: 'RB', ovr: 88, att: 76, def: 89, isLegend: false, eraNote: 'Young defensive speed' },
      { id: 'cro98_ladic', name: 'Dražen Ladić', nation: 'Croatia', year: 1998, pos: 'GK', ovr: 89, att: 30, def: 91, isLegend: false, eraNote: 'Heroic saves against Germany and Netherlands' },
    ],
  },
  {
    id: 'uss_1966',
    nation: 'Soviet Union',
    year: 1966,
    tournament: 'England 1966',
    eraBadge: '🎖️ 4TH PLACE',
    attAvg: 89,
    defAvg: 96,
    players: [
      { id: 'uss66_yashin', name: 'Lev Yashin', nation: 'Soviet Union', year: 1966, pos: 'GK', ovr: 97, att: 30, def: 99, isLegend: true, eraNote: 'The Black Spider, only goalkeeper to ever win the Ballon d’Or' },
      { id: 'uss66_chislenko', name: 'Igor Chislenko', nation: 'Soviet Union', year: 1966, pos: 'RW', ovr: 92, att: 94, def: 60, isLegend: false, eraNote: 'Devastating right winger with goals vs Italy and Hungary' },
      { id: 'uss66_voronin', name: 'Valery Voronin', nation: 'Soviet Union', year: 1966, pos: 'CDM', ovr: 92, att: 84, def: 93, isLegend: true, eraNote: 'The Soviet Alain Delon, world-class defensive midfielder' },
      { id: 'uss66_shesternyov', name: 'Albert Shesternyov', nation: 'Soviet Union', year: 1966, pos: 'CB', ovr: 92, att: 52, def: 94, isLegend: false, eraNote: 'Ivan the Terrible, supreme sweeper' },
      { id: 'uss66_banishevskiy', name: 'Anatoliy Banishevskiy', nation: 'Soviet Union', year: 1966, pos: 'ST', ovr: 89, att: 91, def: 48, isLegend: false, eraNote: 'Dynamic Azerbaijani striker' },
      { id: 'uss66_sabo', name: 'József Szabó', nation: 'Soviet Union', year: 1966, pos: 'CM', ovr: 88, att: 86, def: 84, isLegend: false, eraNote: 'Tough-tackling Ukrainian playmaker' },
      { id: 'uss66_danilov', name: 'Vasiliy Danilov', nation: 'Soviet Union', year: 1966, pos: 'LB', ovr: 88, att: 76, def: 89, isLegend: false, eraNote: 'Speedy full-back' },
      { id: 'uss66_ponomaryov', name: 'Vladimir Ponomaryov', nation: 'Soviet Union', year: 1966, pos: 'RB', ovr: 88, att: 78, def: 89, isLegend: false, eraNote: 'Disciplined right flank marker' },
    ],
  },
  {
    id: 'bra_1982',
    nation: 'Brazil',
    year: 1982,
    tournament: 'Spain 1982',
    eraBadge: '✨ JOGO BONITO',
    attAvg: 97,
    defAvg: 85,
    players: [
      { id: 'bra82_zico', name: 'Zico', nation: 'Brazil', year: 1982, pos: 'CAM', ovr: 97, att: 98, def: 60, isLegend: true, eraNote: 'The White Pelé, 4 goals and 4 assists of pure magic' },
      { id: 'bra82_socrates', name: 'Sócrates', nation: 'Brazil', year: 1982, pos: 'CM', ovr: 95, att: 96, def: 74, isLegend: true, eraNote: 'Doctor Sócrates, towering visionary with backheel passes' },
      { id: 'bra82_falcao', name: 'Paulo Roberto Falcão', nation: 'Brazil', year: 1982, pos: 'CM', ovr: 94, att: 94, def: 82, isLegend: true, eraNote: 'The 8th King of Rome, scored equalizer vs Italy' },
      { id: 'bra82_eder', name: 'Éder', nation: 'Brazil', year: 1982, pos: 'LW', ovr: 92, att: 94, def: 52, isLegend: false, eraNote: 'Canon-shot lob vs USSR and goal vs Scotland' },
      { id: 'bra82_junior', name: 'Júnior', nation: 'Brazil', year: 1982, pos: 'LB', ovr: 94, att: 92, def: 88, isLegend: true, eraNote: 'Midfielder playing left-back, scored against Argentina' },
      { id: 'bra82_leandro', name: 'Leandro', nation: 'Brazil', year: 1982, pos: 'RB', ovr: 91, att: 88, def: 87, isLegend: false, eraNote: 'Flawless technique on the right' },
      { id: 'bra82_serginho', name: 'Serginho Chulapa', nation: 'Brazil', year: 1982, pos: 'ST', ovr: 88, att: 90, def: 42, isLegend: false, eraNote: 'Physical center-forward' },
      { id: 'bra82_oscar', name: 'Oscar', nation: 'Brazil', year: 1982, pos: 'CB', ovr: 89, att: 60, def: 90, isLegend: false, eraNote: 'Near-miracle header saved by Zoff' },
      { id: 'bra82_luizinho', name: 'Luizinho', nation: 'Brazil', year: 1982, pos: 'CB', ovr: 87, att: 62, def: 88, isLegend: false, eraNote: 'Composed ball-playing defender' },
      { id: 'bra82_waldir', name: 'Waldir Peres', nation: 'Brazil', year: 1982, pos: 'GK', ovr: 83, att: 30, def: 84, isLegend: false, eraNote: 'The Achilles heel of the greatest non-winning team' },
    ],
  },
  {
    id: 'fra_2018',
    nation: 'France',
    year: 2018,
    tournament: 'Russia 2018',
    eraBadge: '🏆 CHAMPIONS',
    attAvg: 95,
    defAvg: 93,
    players: [
      { id: 'fra18_mbappe', name: 'Kylian Mbappé', nation: 'France', year: 2018, pos: 'RW', ovr: 96, att: 98, def: 50, isLegend: true, eraNote: 'Best Young Player with 4 goals, first teenager to score in final since Pelé' },
      { id: 'fra18_griezmann', name: 'Antoine Griezmann', nation: 'France', year: 2018, pos: 'CAM', ovr: 94, att: 95, def: 68, isLegend: true, eraNote: 'Bronze Ball with 4 goals and 3 assists' },
      { id: 'fra18_kante', name: 'N’Golo Kanté', nation: 'France', year: 2018, pos: 'CDM', ovr: 95, att: 76, def: 98, isLegend: true, eraNote: 'Recovered 61 balls, covers 71% of the earth surface' },
      { id: 'fra18_pogba', name: 'Paul Pogba', nation: 'France', year: 2018, pos: 'CM', ovr: 92, att: 91, def: 82, isLegend: false, eraNote: 'Curled left-foot strike in the final' },
      { id: 'fra18_varane', name: 'Raphaël Varane', nation: 'France', year: 2018, pos: 'CB', ovr: 93, att: 64, def: 95, isLegend: false, eraNote: 'Header vs Uruguay and flawless defending' },
      { id: 'fra18_umtiti', name: 'Samuel Umtiti', nation: 'France', year: 2018, pos: 'CB', ovr: 90, att: 62, def: 92, isLegend: false, eraNote: 'Winning header in semifinal vs Belgium' },
      { id: 'fra18_pavard', name: 'Benjamin Pavard', nation: 'France', year: 2018, pos: 'RB', ovr: 90, att: 84, def: 88, isLegend: false, eraNote: 'Goal of the Tournament slicing half-volley vs Argentina' },
      { id: 'fra18_hernandez', name: 'Lucas Hernández', nation: 'France', year: 2018, pos: 'LB', ovr: 90, att: 80, def: 91, isLegend: false, eraNote: 'Relentless fighting spirit on the flank' },
      { id: 'fra18_giroud', name: 'Olivier Giroud', nation: 'France', year: 2018, pos: 'ST', ovr: 88, att: 88, def: 60, isLegend: false, eraNote: 'Selfless aerial pivot holding up play for Mbappé' },
      { id: 'fra18_lloris', name: 'Hugo Lloris', nation: 'France', year: 2018, pos: 'GK', ovr: 92, att: 30, def: 94, isLegend: false, eraNote: 'Flying one-handed save vs Alderweireld' },
    ],
  },
  {
    id: 'bel_2018',
    nation: 'Belgium',
    year: 2018,
    tournament: 'Russia 2018',
    eraBadge: '🥉 3RD PLACE',
    attAvg: 95,
    defAvg: 90,
    players: [
      { id: 'bel18_hazard', name: 'Eden Hazard', nation: 'Belgium', year: 2018, pos: 'LW', ovr: 96, att: 97, def: 55, isLegend: true, eraNote: 'Silver Ball with 40 completed dribbles (most in tournament)' },
      { id: 'bel18_debruyne', name: 'Kevin De Bruyne', nation: 'Belgium', year: 2018, pos: 'CAM', ovr: 95, att: 96, def: 76, isLegend: true, eraNote: 'Long-range laser strike to eliminate Brazil' },
      { id: 'bel18_lukaku', name: 'Romelu Lukaku', nation: 'Belgium', year: 2018, pos: 'ST', ovr: 92, att: 94, def: 52, isLegend: false, eraNote: 'Bronze Boot with 4 goals and dummy vs Japan' },
      { id: 'bel18_witsel', name: 'Axel Witsel', nation: 'Belgium', year: 2018, pos: 'CDM', ovr: 89, att: 78, def: 89, isLegend: false, eraNote: 'Reliable passing shield' },
      { id: 'bel18_meunier', name: 'Thomas Meunier', nation: 'Belgium', year: 2018, pos: 'RB', ovr: 89, att: 86, def: 86, isLegend: false, eraNote: 'Scored in 3rd place playoff' },
      { id: 'bel18_kompany', name: 'Vincent Kompany', nation: 'Belgium', year: 2018, pos: 'CB', ovr: 91, att: 60, def: 93, isLegend: false, eraNote: 'Commanding leadership and block against Neymar' },
      { id: 'bel18_vertonghen', name: 'Jan Vertonghen', nation: 'Belgium', year: 2018, pos: 'LB', ovr: 90, att: 78, def: 91, isLegend: false, eraNote: 'Impossible looping header from 18.6m vs Japan' },
      { id: 'bel18_courtois', name: 'Thibaut Courtois', nation: 'Belgium', year: 2018, pos: 'GK', ovr: 94, att: 30, def: 96, isLegend: true, eraNote: 'Golden Glove with fingertip save vs Neymar in 93rd min' },
    ],
  },
  {
    id: 'col_1990',
    nation: 'Colombia',
    year: 1990,
    tournament: 'Italy 1990',
    eraBadge: '⚡ CULT HEROES',
    attAvg: 90,
    defAvg: 88,
    players: [
      { id: 'col90_valderrama', name: 'Carlos Valderrama', nation: 'Colombia', year: 1990, pos: 'CAM', ovr: 93, att: 94, def: 60, isLegend: true, eraNote: 'Golden afro and no-look pass to Rincón vs Germany' },
      { id: 'col90_rincon', name: 'Freddy Rincón', nation: 'Colombia', year: 1990, pos: 'CM', ovr: 90, att: 91, def: 76, isLegend: false, eraNote: 'Historic 93rd minute nutmeg goal past Illgner' },
      { id: 'col90_higuita', name: 'René Higuita', nation: 'Colombia', year: 1990, pos: 'GK', ovr: 89, att: 60, def: 88, isLegend: true, eraNote: 'El Loco, sweeping outside penalty box and taking free kicks' },
      { id: 'col90_escobar', name: 'Andrés Escobar', nation: 'Colombia', year: 1990, pos: 'CB', ovr: 89, att: 55, def: 91, isLegend: false, eraNote: 'The Gentleman of Football' },
      { id: 'col90_alvarez', name: 'Leonel Álvarez', nation: 'Colombia', year: 1990, pos: 'CDM', ovr: 88, att: 65, def: 90, isLegend: false, eraNote: 'Tough-as-nails midfield breaker' },
      { id: 'col90_herrera', name: 'Luis Fernando Herrera', nation: 'Colombia', year: 1990, pos: 'RB', ovr: 87, att: 80, def: 86, isLegend: false, eraNote: 'Energetic full-back' },
      { id: 'col90_gomez', name: 'Gabriel Gómez', nation: 'Colombia', year: 1990, pos: 'LB', ovr: 86, att: 76, def: 86, isLegend: false, eraNote: 'Steady defender' },
      { id: 'col90_redin', name: 'Bernardo Redín', nation: 'Colombia', year: 1990, pos: 'ST', ovr: 88, att: 89, def: 46, isLegend: false, eraNote: '2 World Cup goals in Italy' },
    ],
  },
  {
    id: 'cmr_1990',
    nation: 'Cameroon',
    year: 1990,
    tournament: 'Italy 1990',
    eraBadge: '🦁 INDOMITABLE',
    attAvg: 90,
    defAvg: 89,
    players: [
      { id: 'cmr90_milla', name: 'Roger Milla', nation: 'Cameroon', year: 1990, pos: 'ST', ovr: 94, att: 96, def: 40, isLegend: true, eraNote: '38-year-old supersub with 4 goals and corner flag dance' },
      { id: 'cmr90_omam', name: 'François Omam-Biyik', nation: 'Cameroon', year: 1990, pos: 'ST', ovr: 89, att: 91, def: 44, isLegend: false, eraNote: 'Towering header to defeat defending champions Argentina' },
      { id: 'cmr90_nkono', name: 'Thomas N’Kono', nation: 'Cameroon', year: 1990, pos: 'GK', ovr: 92, att: 30, def: 94, isLegend: true, eraNote: 'Buffon hero and acrobatic saves wearing sweatpants' },
      { id: 'cmr90_kunde', name: 'Emmanuel Kundé', nation: 'Cameroon', year: 1990, pos: 'CB', ovr: 88, att: 65, def: 90, isLegend: false, eraNote: 'Penalty equalizer against England' },
      { id: 'cmr90_ebwelle', name: 'Bertin Ebwellé', nation: 'Cameroon', year: 1990, pos: 'LB', ovr: 87, att: 76, def: 88, isLegend: false, eraNote: 'Tenacious full-back' },
      { id: 'cmr90_massing', name: 'Benjamin Massing', nation: 'Cameroon', year: 1990, pos: 'CB', ovr: 87, att: 50, def: 90, isLegend: false, eraNote: 'Uncompromising challenge on Caniggia' },
      { id: 'cmr90_mbouh', name: 'Émile M’Bouh', nation: 'Cameroon', year: 1990, pos: 'CDM', ovr: 87, att: 74, def: 88, isLegend: false, eraNote: 'Physical midfield presence' },
    ],
  },
  {
    id: 'nga_1994',
    nation: 'Nigeria',
    year: 1994,
    tournament: 'USA 1994',
    eraBadge: '🦅 SUPER EAGLES',
    attAvg: 93,
    defAvg: 87,
    players: [
      { id: 'nga94_yekini', name: 'Rashidi Yekini', nation: 'Nigeria', year: 1994, pos: 'ST', ovr: 93, att: 95, def: 44, isLegend: true, eraNote: 'Iconic celebration shaking the goal net vs Bulgaria' },
      { id: 'nga94_amokachi', name: 'Daniel Amokachi', nation: 'Nigeria', year: 1994, pos: 'ST', ovr: 91, att: 92, def: 52, isLegend: false, eraNote: 'The Bull with 2 blistering World Cup strikes' },
      { id: 'nga94_amunike', name: 'Emmanuel Amunike', nation: 'Nigeria', year: 1994, pos: 'LW', ovr: 91, att: 92, def: 58, isLegend: false, eraNote: 'Lobbed goal vs Italy and rapid pace' },
      { id: 'nga94_finidi', name: 'Finidi George', nation: 'Nigeria', year: 1994, pos: 'RW', ovr: 91, att: 92, def: 64, isLegend: false, eraNote: 'Delicate chip vs Greece' },
      { id: 'nga94_okocha', name: 'Jay-Jay Okocha', nation: 'Nigeria', year: 1994, pos: 'CAM', ovr: 92, att: 94, def: 55, isLegend: true, eraNote: '15 completed dribbles in a single match vs Italy' },
      { id: 'nga94_oliseh', name: 'Sunday Oliseh', nation: 'Nigeria', year: 1994, pos: 'CDM', ovr: 90, att: 80, def: 90, isLegend: false, eraNote: 'Deep diagonal long-ball master' },
      { id: 'nga94_okafor', name: 'Uche Okechukwu', nation: 'Nigeria', year: 1994, pos: 'CB', ovr: 88, att: 50, def: 90, isLegend: false, eraNote: 'The Gentle Giant center-back' },
      { id: 'nga94_emenalo', name: 'Michael Emenalo', nation: 'Nigeria', year: 1994, pos: 'LB', ovr: 86, att: 76, def: 87, isLegend: false, eraNote: 'Solid left-back cover' },
      { id: 'nga94_rufai', name: 'Peter Rufai', nation: 'Nigeria', year: 1994, pos: 'GK', ovr: 87, att: 30, def: 88, isLegend: false, eraNote: 'Prince of the goalposts' },
    ],
  },
];

/**
 * Historical opponents for the 7-match tournament run
 */
export const SETE_A_ZERO_OPPONENTS: Array<{ round: string; name: string; squadId: string; defBias: number }> = [
  { round: 'Group Stage · Match 1', name: 'Uruguay 1950', squadId: 'ita_1982', defBias: 86 },
  { round: 'Group Stage · Match 2', name: 'Soviet Union 1966', squadId: 'uss_1966', defBias: 89 },
  { round: 'Group Stage · Match 3', name: 'Portugal 1966', squadId: 'por_1966', defBias: 88 },
  { round: 'Round of 16', name: 'Croatia 1998', squadId: 'cro_1998', defBias: 90 },
  { round: 'Quarter-Final', name: 'Netherlands 1974', squadId: 'ned_1974', defBias: 91 },
  { round: 'Semi-Final', name: 'France 1998', squadId: 'fra_1998', defBias: 94 },
  { round: 'WORLD CUP FINAL', name: 'Brazil 1970', squadId: 'bra_1970', defBias: 95 },
];

/**
 * Checks if a player's natural position can fit into a formation slot under strict positional locking
 */
export function canHistoricalPlayerFitSlot(playerPos: string, slotPos: string): boolean {
  if (playerPos === slotPos) return true;
  // Natural positional flexibilities
  if ((slotPos === 'CB' && playerPos === 'CB') || (slotPos === 'GK' && playerPos === 'GK')) return true;
  if ((slotPos === 'LB' || slotPos === 'RB') && (playerPos === 'LB' || playerPos === 'RB')) return true;
  if ((slotPos === 'CM' || slotPos === 'CDM' || slotPos === 'CAM') && (playerPos === 'CM' || playerPos === 'CDM' || playerPos === 'CAM')) return true;
  if ((slotPos === 'LW' || slotPos === 'RW' || slotPos === 'ST') && (playerPos === 'LW' || playerPos === 'RW' || playerPos === 'ST')) return true;
  return false;
}

/**
 * Calculates attack, defense, OVR, and clean sheet rating for drafted XI
 */
export function evaluateSeteAZeroTeam(
  draftedPlayers: Array<HistoricalPlayer | null>,
  formation: SeteAZeroFormation,
  style: SeteAZeroStyle
): {
  isComplete: boolean;
  filledCount: number;
  avgOvr: number;
  attRating: number;
  defRating: number;
  cleanSheetShield: number; // 0..100
} {
  const valid = draftedPlayers.filter((p): p is HistoricalPlayer => Boolean(p));
  if (valid.length === 0) {
    return { isComplete: false, filledCount: 0, avgOvr: 0, attRating: 0, defRating: 0, cleanSheetShield: 0 };
  }

  const sumOvr = valid.reduce((acc, p) => acc + p.ovr, 0);
  const sumAtt = valid.reduce((acc, p) => acc + p.att, 0);
  const sumDef = valid.reduce((acc, p) => acc + p.def, 0);

  let attMult = 1.0;
  let defMult = 1.0;
  if (style === 'Defensive') {
    attMult = 0.92;
    defMult = 1.15;
  } else if (style === 'Attacking') {
    attMult = 1.15;
    defMult = 0.90;
  }

  // Formation specific clean sheet boosts
  let formationDefBonus = 0;
  if (formation === '5-3-2' || formation === '4-5-1') formationDefBonus = 5;
  if (formation === '4-2-4') formationDefBonus = -4;

  const avgOvr = Math.round(sumOvr / valid.length);
  const attRating = Math.round((sumAtt / valid.length) * attMult);
  const defRating = Math.round((sumDef / valid.length) * defMult + formationDefBonus);

  // Clean sheet shield (0..100) determining probability of not conceding
  const cleanSheetShield = Math.max(30, Math.min(96, Math.round(defRating * 0.9 + (style === 'Defensive' ? 10 : 0))));

  return {
    isComplete: valid.length === 11,
    filledCount: valid.length,
    avgOvr,
    attRating,
    defRating,
    cleanSheetShield,
  };
}

export interface MatchSimulationResult {
  round: string;
  opponentName: string;
  myScore: number;
  oppScore: number;
  won: boolean;
  cleanSheet: boolean;
  events: Array<{ minute: number; text: string; scorer?: string; isCleanSheetSave?: boolean }>;
  coachReport: string;
}

/**
 * Simulates a single 7a0 tournament match with variance and realistic football logic
 */
export function simulateSeteAZeroMatch(
  draftedPlayers: HistoricalPlayer[],
  matchIndex: number,
  style: SeteAZeroStyle,
  formation: SeteAZeroFormation,
  seed = Date.now()
): MatchSimulationResult {
  const oppConfig = SETE_A_ZERO_OPPONENTS[Math.min(matchIndex, SETE_A_ZERO_OPPONENTS.length - 1)];
  const teamEval = evaluateSeteAZeroTeam(draftedPlayers, formation, style);

  // Pseudo-random deterministic generator based on seed + matchIndex
  let s = (seed + matchIndex * 1999) % 2147483647;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  const attackers = draftedPlayers.filter((p) => p.pos === 'ST' || p.pos === 'LW' || p.pos === 'RW' || p.pos === 'CAM');
  const primaryScorers = attackers.length > 0 ? attackers : draftedPlayers;

  // Goals scored by user team: driven by team attRating vs opponent defBias
  const diff = teamEval.attRating - oppConfig.defBias;
  let expectedMyGoals = 1.6 + diff * 0.08;
  if (style === 'Attacking') expectedMyGoals += 0.6;
  if (style === 'Defensive') expectedMyGoals -= 0.3;

  let myScore = 0;
  const rollGoals = rand();
  if (rollGoals > 0.85) myScore = Math.max(2, Math.round(expectedMyGoals + 1.2));
  else if (rollGoals > 0.40) myScore = Math.max(1, Math.round(expectedMyGoals));
  else if (rollGoals > 0.15) myScore = 1;
  else myScore = 0;

  // Conceded goals: Key to 7–0 feat!
  // Clean sheet shield determines probability of 0 conceded
  const cleanSheetThreshold = (teamEval.cleanSheetShield / 100) * 0.76;
  const rollConceded = rand();
  let oppScore = 0;
  if (rollConceded > cleanSheetThreshold) {
    // Conceded a goal
    oppScore = rand() > 0.75 ? 2 : 1;
  } else {
    oppScore = 0; // Clean sheet preserved!
  }

  // Knockout rounds: Must have a winner
  if (matchIndex >= 3 && myScore === oppScore) {
    if (rand() > 0.35 || teamEval.avgOvr >= oppConfig.defBias) {
      myScore += 1;
    } else {
      oppScore += 1;
    }
  }

  const cleanSheet = oppScore === 0;
  const won = myScore > oppScore;

  // Generate match minutes and events
  const events: MatchSimulationResult['events'] = [];
  const minutesTaken = new Set<number>();

  const getUniqueMinute = (minRange: [number, number]): number => {
    for (let attempts = 0; attempts < 10; attempts++) {
      const m = Math.floor(minRange[0] + rand() * (minRange[1] - minRange[0]));
      if (!minutesTaken.has(m)) {
        minutesTaken.add(m);
        return m;
      }
    }
    return Math.floor(minRange[0] + rand() * (minRange[1] - minRange[0]));
  };

  for (let i = 0; i < myScore; i++) {
    const scorer = primaryScorers[Math.floor(rand() * primaryScorers.length)];
    const m = getUniqueMinute([8, 88]);
    events.push({
      minute: m,
      text: `⚽ GOAL! ${scorer.name} (${scorer.nation} '${String(scorer.year).slice(-2)}) strikes cleanly past the keeper!`,
      scorer: scorer.name,
    });
  }

  if (cleanSheet) {
    const gk = draftedPlayers.find((p) => p.pos === 'GK') || draftedPlayers[0];
    const m = getUniqueMinute([55, 85]);
    events.push({
      minute: m,
      text: `🧤 CLUTCH SAVE! ${gk.name} dives full stretch to tip away an equalizer and preserve the clean sheet!`,
      isCleanSheetSave: true,
    });
  } else {
    for (let j = 0; j < oppScore; j++) {
      const m = getUniqueMinute([15, 89]);
      events.push({
        minute: m,
        text: `⚠️ CONCEDED! ${oppConfig.name} break through the backline to score.`,
      });
    }
  }

  events.sort((a, b) => a.minute - b.minute);

  // Coach Report
  let coachReport = '';
  if (won && cleanSheet) {
    coachReport = `Masterclass clean sheet. The ${formation} in ${style} shape neutralized ${oppConfig.name}'s threats. The 7–0 dream stays alive!`;
  } else if (won && !cleanSheet) {
    coachReport = `Victory secured, but conceding to ${oppConfig.name} breaks the perfect 7–0 clean sheet record for this run. Tournament continues!`;
  } else {
    coachReport = `Upset defeat against ${oppConfig.name}. Tactical discipline slipped under tournament pressure.`;
  }

  return {
    round: oppConfig.round,
    opponentName: oppConfig.name,
    myScore,
    oppScore,
    won,
    cleanSheet,
    events,
    coachReport,
  };
}

export function getDailyChallengeSeed(dateStr = new Date().toISOString().slice(0, 10)): number {
  const digits = dateStr.replace(/\D/g, '');
  const parsed = Number(digits);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 20260707;
}

export function rollHistoricalSquadSeeded(
  squads: HistoricalSquad[],
  seed: number,
  preferredNation: string | null = null,
  excludeId: string | null = null
): HistoricalSquad {
  let pool = squads;
  if (preferredNation) {
    const sameNation = squads.filter((s) => s.nation === preferredNation && s.id !== excludeId);
    if (sameNation.length > 0) pool = sameNation;
  } else if (excludeId) {
    const others = squads.filter((s) => s.id !== excludeId);
    if (others.length > 0) pool = others;
  }
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  const frac = x - Math.floor(x);
  return pool[Math.floor(frac * pool.length) % pool.length];
}

/* =========================================================================
   2. BE-A-PRO CAREER MODE ENGINE
========================================================================= */

export type ProTrainingFocus = 'balanced' | 'finishing' | 'playmaking' | 'physical' | 'defending';

export interface ProPlayerProfile {
  name: string;
  nation: string;
  position: 'ST' | 'CAM' | 'RW' | 'LW' | 'CM' | 'CB';
  age: number;
  season: number;
  currentClub: string;
  currentLeague: string;
  clubReputation: number; // 1..5 stars
  weeklySalary: number; // in coins equivalent
  careerEarnings: number;
  skillPoints: number;
  ovr: number;
  stats: {
    pac: number;
    sho: number;
    fin: number;
    pas: number;
    dri: number;
    def: number;
    phy: number;
  };
  trophies: string[];
  careerStats: {
    appearances: number;
    goals: number;
    assists: number;
    cleanSheets: number;
    manOfTheMatch: number;
    avgRating: number;
  };
}

export interface SeasonSummary {
  season: number;
  age: number;
  club: string;
  league: string;
  trainingFocus: ProTrainingFocus;
  gamesPlayed: number;
  goals: number;
  assists: number;
  avgRating: number;
  spEarned: number;
  coinsEarned: number;
  trophiesWon: string[];
  highlights: string[];
  transferOffers: Array<{ club: string; league: string; weeklySalary: number; rep: number }>;
}

export function createNewProPlayer(name: string, nation: string, position: ProPlayerProfile['position']): ProPlayerProfile {
  const baseStats = {
    ST: { pac: 75, sho: 76, fin: 77, pas: 66, dri: 74, def: 50, phy: 72 },
    CAM: { pac: 72, sho: 73, fin: 71, pas: 78, dri: 77, def: 48, phy: 68 },
    RW: { pac: 80, sho: 72, fin: 72, pas: 70, dri: 78, def: 46, phy: 67 },
    LW: { pac: 80, sho: 72, fin: 72, pas: 70, dri: 78, def: 46, phy: 67 },
    CM: { pac: 70, sho: 68, fin: 66, pas: 76, dri: 74, def: 68, phy: 72 },
    CB: { pac: 68, sho: 48, fin: 42, pas: 66, dri: 64, def: 78, phy: 80 },
  }[position];

  const ovr = Math.round(
    Object.values(baseStats).reduce((a, b) => a + b, 0) / Object.values(baseStats).length
  );

  return {
    name: name.trim() || 'Alex Mercer',
    nation: nation || 'Brazil',
    position,
    age: 17,
    season: 1,
    currentClub: 'Sporting CP B',
    currentLeague: 'Liga Portugal',
    clubReputation: 2,
    weeklySalary: 120,
    careerEarnings: 0,
    skillPoints: 6,
    ovr,
    stats: baseStats,
    trophies: [],
    careerStats: {
      appearances: 0,
      goals: 0,
      assists: 0,
      cleanSheets: 0,
      manOfTheMatch: 0,
      avgRating: 6.8,
    },
  };
}

export function simulateProSeason(
  player: ProPlayerProfile,
  seed = Date.now(),
  trainingFocus: ProTrainingFocus = 'balanced'
): SeasonSummary {
  let s = (seed + player.season * 777) % 2147483647;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  const games = 34 + Math.floor(rand() * 8); // 34..42 games
  const agePrimeFactor = player.age >= 22 && player.age <= 29 ? 0.1 : player.age > 32 ? -0.12 : 0;
  const ovrFactor = (player.ovr - 65) / 30 + agePrimeFactor;

  const focusGoalMod = trainingFocus === 'finishing' ? 3 : trainingFocus === 'balanced' ? 1 : 0;
  const focusAssistMod = trainingFocus === 'playmaking' ? 3 : trainingFocus === 'balanced' ? 1 : 0;
  const focusGamesMod = trainingFocus === 'physical' ? 2 : 0;

  let goals = 0;
  let assists = 0;
  if (player.position === 'ST') {
    goals = Math.max(4, Math.round(10 + ovrFactor * 26 + (rand() - 0.5) * 6 + focusGoalMod));
    assists = Math.max(2, Math.round(4 + ovrFactor * 10 + (rand() - 0.5) * 4 + focusAssistMod));
  } else if (player.position === 'RW' || player.position === 'LW') {
    goals = Math.max(3, Math.round(8 + ovrFactor * 18 + (rand() - 0.5) * 5 + focusGoalMod));
    assists = Math.max(3, Math.round(7 + ovrFactor * 15 + (rand() - 0.5) * 4 + focusAssistMod));
  } else if (player.position === 'CAM') {
    goals = Math.max(2, Math.round(6 + ovrFactor * 14 + (rand() - 0.5) * 4 + focusGoalMod));
    assists = Math.max(5, Math.round(10 + ovrFactor * 18 + (rand() - 0.5) * 5 + focusAssistMod));
  } else if (player.position === 'CM') {
    goals = Math.max(1, Math.round(3 + ovrFactor * 8 + (rand() - 0.5) * 3 + Math.floor(focusGoalMod / 2)));
    assists = Math.max(3, Math.round(6 + ovrFactor * 12 + (rand() - 0.5) * 4 + focusAssistMod));
  } else {
    goals = Math.max(0, Math.round(1 + ovrFactor * 4 + (rand() - 0.5) * 2));
    assists = Math.max(0, Math.round(1 + ovrFactor * 3 + (rand() - 0.5) * 2));
  }

  const avgRating = Math.min(9.5, Math.max(6.2, Math.round((6.6 + ovrFactor * 1.5 + (rand() - 0.5) * 0.4) * 10) / 10));
  const spEarned = Math.max(4, Math.round(5 + (avgRating - 6.5) * 6 + (goals > 15 ? 3 : 0)));
  const coinsEarned = player.weeklySalary * 36; // 36-week seasonal payout

  const trophiesWon: string[] = [];
  if (player.ovr >= 78 && rand() > 0.45) trophiesWon.push(`${player.currentLeague} Domestic Cup`);
  if (player.ovr >= 84 && rand() > 0.40) trophiesWon.push(`${player.currentLeague} Championship`);
  if (player.ovr >= 88 && rand() > 0.50) trophiesWon.push('UEFA Champions League');
  if (goals >= 24 && rand() > 0.35) trophiesWon.push('Golden Boot Award');
  if (player.ovr >= 92 && avgRating >= 8.2 && rand() > 0.40) trophiesWon.push('Ballon d’Or');

  const highlights: string[] = [];
  if (player.season === 1) {
    highlights.push(`Senior debut at age ${player.age} for ${player.currentClub} in ${player.currentLeague}.`);
  } else {
    highlights.push(`Logged ${games + focusGamesMod} appearances for ${player.currentClub} (${trainingFocus} training block).`);
  }
  if (goals >= 20) {
    highlights.push(`Headline campaign with ${goals} goals, firing ${player.currentClub} up the ${player.currentLeague} table.`);
  } else if (assists >= 12) {
    highlights.push(`Chief creator with ${assists} assists across domestic and continental fixtures.`);
  } else if (player.position === 'CB' && avgRating >= 7.3) {
    highlights.push(`Marshaled the backline with ${Math.round(10 + rand() * 8)} clean sheets and aerial dominance.`);
  }
  if (player.ovr >= 79 && rand() > 0.4) {
    highlights.push(`Called up to senior ${player.nation} national camp on the back of ${avgRating} form.`);
  }
  if (trophiesWon.length > 0) {
    highlights.push(`Lifted silverware: ${trophiesWon.join(', ')}.`);
  }

  // Generate transfer offers across multiple leagues as OVR grows
  const transferOffers: SeasonSummary['transferOffers'] = [];
  if (player.ovr >= 74 && player.clubReputation < 3) {
    transferOffers.push({ club: 'Ajax', league: 'Eredivisie', weeklySalary: 320, rep: 3 });
    transferOffers.push({ club: 'Aston Villa', league: 'Premier League', weeklySalary: 450, rep: 3 });
    transferOffers.push({ club: 'Olympique Lyon', league: 'Ligue 1', weeklySalary: 390, rep: 3 });
  }
  if (player.ovr >= 80 && player.clubReputation < 4) {
    transferOffers.push({ club: 'Borussia Dortmund', league: 'Bundesliga', weeklySalary: 750, rep: 4 });
    transferOffers.push({ club: 'Atlético Madrid', league: 'LaLiga', weeklySalary: 850, rep: 4 });
    transferOffers.push({ club: 'AC Milan', league: 'Serie A', weeklySalary: 820, rep: 4 });
  }
  if (player.ovr >= 86 && player.clubReputation <= 5) {
    const giants = [
      { club: 'Real Madrid', league: 'LaLiga', weeklySalary: 1600, rep: 5 },
      { club: 'Manchester City', league: 'Premier League', weeklySalary: 1800, rep: 5 },
      { club: 'Bayern München', league: 'Bundesliga', weeklySalary: 1550, rep: 5 },
      { club: 'Paris Saint-Germain', league: 'Ligue 1', weeklySalary: 1750, rep: 5 },
      { club: 'Inter Milan', league: 'Serie A', weeklySalary: 1450, rep: 5 },
    ].filter((g) => g.club !== player.currentClub);
    transferOffers.push(...giants.slice(0, 3));
  }

  return {
    season: player.season,
    age: player.age,
    club: player.currentClub,
    league: player.currentLeague,
    trainingFocus,
    gamesPlayed: games + focusGamesMod,
    goals,
    assists,
    avgRating,
    spEarned,
    coinsEarned,
    trophiesWon,
    highlights,
    transferOffers,
  };
}

export function applyProStatUpgrade(
  player: ProPlayerProfile,
  statKey: keyof ProPlayerProfile['stats']
): ProPlayerProfile | null {
  if (player.skillPoints <= 0) return null;
  if (player.stats[statKey] >= 99) return null;

  const nextStats = {
    ...player.stats,
    [statKey]: player.stats[statKey] + 1,
  };
  const nextOvr = Math.round(
    Object.values(nextStats).reduce((a, b) => a + b, 0) / Object.values(nextStats).length
  );

  return {
    ...player,
    skillPoints: player.skillPoints - 1,
    stats: nextStats,
    ovr: nextOvr,
  };
}
