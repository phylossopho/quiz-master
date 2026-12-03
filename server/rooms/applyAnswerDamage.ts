import type { Player } from '../../src/types/player';
import { applyDamage, damageFor } from '../../src/lib/combat';

export function applyAnswerDamage(player: Player, opponent: Player, correct: boolean): void {
  if (correct) {
    opponent.hp = applyDamage(opponent.hp, damageFor(player.avatar, opponent.avatar));
  } else {
    player.hp = applyDamage(player.hp, damageFor(opponent.avatar, player.avatar));
  }
}