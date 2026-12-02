import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SETE_A_ZERO_FORMATIONS,
  HISTORICAL_WORLD_CUP_SQUADS,
  canHistoricalPlayerFitSlot,
  evaluateSeteAZeroTeam,
  simulateSeteAZeroMatch,
  getDailyChallengeSeed,
  rollHistoricalSquadSeeded,
  createNewProPlayer,
  simulateProSeason,
  applyProStatUpgrade,
  type SeteAZeroFormation,
  type HistoricalPlayer,
} from './seteAZero.ts';

describe('Sete a Zero (7a0) Engine Unit Tests', () => {
  it('defines all 8 formations each with 11 valid slots', () => {
    const formationKeys = Object.keys(SETE_A_ZERO_FORMATIONS) as SeteAZeroFormation[];
    assert.equal(formationKeys.length, 8);
    for (const key of formationKeys) {
      const def = SETE_A_ZERO_FORMATIONS[key];
      assert.equal(def.slots.length, 11, `Formation ${key} must have exactly 11 slots`);
      assert.equal(def.slots[0].pos, 'GK', `Slot 0 must be GK in ${key}`);
    }
  });

  it('historical database contains authentic squads and top legend seals', () => {
    assert.ok(HISTORICAL_WORLD_CUP_SQUADS.length >= 15);
    const bra70 = HISTORICAL_WORLD_CUP_SQUADS.find((s) => s.id === 'bra_1970');
    assert.ok(bra70);
    const pele = bra70?.players.find((p) => p.name === 'Pelé');
    assert.ok(pele);
    assert.equal(pele?.isLegend, true);
    assert.equal(pele?.ovr, 97);

    const arg86 = HISTORICAL_WORLD_CUP_SQUADS.find((s) => s.id === 'arg_1986');
    assert.ok(arg86);
    const maradona = arg86?.players.find((p) => p.name === 'Diego Maradona');
    assert.ok(maradona);
    assert.equal(maradona?.isLegend, true);
    assert.equal(maradona?.ovr, 98);
  });

  it('strict positional locking enforces compatible player slots', () => {
    // GK can only fit GK
    assert.equal(canHistoricalPlayerFitSlot('GK', 'GK'), true);
    assert.equal(canHistoricalPlayerFitSlot('ST', 'GK'), false);
    assert.equal(canHistoricalPlayerFitSlot('GK', 'ST'), false);

    // Defenders
    assert.equal(canHistoricalPlayerFitSlot('CB', 'CB'), true);
    assert.equal(canHistoricalPlayerFitSlot('LB', 'RB'), true); // Flank flexibility
    assert.equal(canHistoricalPlayerFitSlot('CB', 'ST'), false);

    // Attackers
    assert.equal(canHistoricalPlayerFitSlot('ST', 'LW'), true); // Forward flexibility
    assert.equal(canHistoricalPlayerFitSlot('RW', 'ST'), true);
    assert.equal(canHistoricalPlayerFitSlot('ST', 'CB'), false);
  });

  it('evaluates drafted XI attack, defense, and clean sheet shield', () => {
    const bra70 = HISTORICAL_WORLD_CUP_SQUADS.find((s) => s.id === 'bra_1970')!;
    const eleven: HistoricalPlayer[] = bra70.players.slice(0, 11);
    const res = evaluateSeteAZeroTeam(eleven, '4-3-3', 'Defensive');
    assert.equal(res.isComplete, true);
    assert.equal(res.filledCount, 11);
    assert.ok(res.avgOvr >= 85);
    assert.ok(res.cleanSheetShield > 60);
  });

  it('simulates 7a0 tournament match with events and coach report', () => {
    const bra70 = HISTORICAL_WORLD_CUP_SQUADS.find((s) => s.id === 'bra_1970')!;
    const match = simulateSeteAZeroMatch(bra70.players.slice(0, 11), 0, 'Defensive', '4-3-3', 42);
    assert.ok(match.round.includes('Group Stage'));
    assert.ok(typeof match.myScore === 'number');
    assert.ok(typeof match.oppScore === 'number');
    assert.ok(match.events.length > 0);
    assert.ok(match.coachReport.length > 10);
  });

  it('generates deterministic daily challenge rolls for the same calendar date', () => {
    const seedA = getDailyChallengeSeed('2026-12-02');
    const seedB = getDailyChallengeSeed('2026-12-02');
    assert.equal(seedA, seedB);
    const pick1 = rollHistoricalSquadSeeded(HISTORICAL_WORLD_CUP_SQUADS, seedA + 1);
    const pick2 = rollHistoricalSquadSeeded(HISTORICAL_WORLD_CUP_SQUADS, seedB + 1);
    assert.equal(pick1.id, pick2.id);
  });
});

describe('Be-A-Pro Player Career Mode Unit Tests', () => {
  it('initializes a fresh 17-year old prospect with balanced attributes', () => {
    const pro = createNewProPlayer('Mateo Silva', 'Brazil', 'ST');
    assert.equal(pro.name, 'Mateo Silva');
    assert.equal(pro.age, 17);
    assert.equal(pro.season, 1);
    assert.ok(pro.ovr >= 68 && pro.ovr <= 76);
    assert.equal(pro.skillPoints, 6);
  });

  it('simulates career season with training focus awarding appearances, goals, highlights, and skill points', () => {
    const pro = createNewProPlayer('Mateo Silva', 'Brazil', 'ST');
    const summary = simulateProSeason(pro, 12345, 'finishing');
    assert.equal(summary.season, 1);
    assert.equal(summary.trainingFocus, 'finishing');
    assert.ok(summary.gamesPlayed >= 30);
    assert.ok(summary.goals >= 4);
    assert.ok(summary.spEarned >= 4);
    assert.ok(summary.coinsEarned > 0);
    assert.ok(summary.highlights.length >= 1);
  });

  it('allows skill points allocation to upgrade player attributes', () => {
    const pro = createNewProPlayer('Mateo Silva', 'Brazil', 'ST');
    const initialSho = pro.stats.sho;
    const upgraded = applyProStatUpgrade(pro, 'sho');
    assert.ok(upgraded);
    assert.equal(upgraded.stats.sho, initialSho + 1);
    assert.equal(upgraded.skillPoints, 5);
  });
});
