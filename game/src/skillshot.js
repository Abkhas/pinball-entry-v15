// BLUENOTE skill shot. Three plunger tiers — SOFT, MEDIUM, FULL — and the
// FULL tier lights a note directly. The tier is judged on the launch, and the
// result is announced once, so the player learns the feel of the plunger.
import { SKILL_SHOT_VALUE } from './constants.js';
import { addScore } from './scoring.js';

const TIER_NAMES = ['SOFT', 'MEDIUM', 'FULL'];

export function judgeSkillShot(g, tier) {
  g.skill.tiersLit[tier] = true;
  if (tier === 2) {
    // FULL: light the first unlit note and pay the skill shot.
    const next = g.bank.notes.find((n) => !n.lit);
    if (next) next.lit = true;
    if (!g.skill.earned) {
      g.skill.earned = true;
      addScore(g, SKILL_SHOT_VALUE, 480, 900, `SKILL SHOT +${SKILL_SHOT_VALUE}`);
    }
    g.banner = { text: 'FULL — SKILL SHOT', sub: 'A NOTE LIGHTS STRAIGHT AWAY', until: g.time + 3 };
  } else {
    g.banner = { text: `${TIER_NAMES[tier]} LAUNCH`, sub: 'HOLD LONGER FOR A FULL SKILL SHOT', until: g.time + 2 };
  }
}
