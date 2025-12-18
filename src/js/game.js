import Warrior from './characters/Warrior.js';
import Archer from './characters/Archer.js';
import Mage from './characters/Mage.js';
import Dwarf from './characters/Dwarf.js';
import Crossbowman from './characters/Crossbowman.js';
import Demiurge from './characters/Demiurge.js';

export function play(players) {
  let round = 1;
  while (players.filter(p => !p.isDead()).length > 1) {
    console.log(`--- Round ${round} ---`);
    for (const player of players) {
      player.turn(players);
      console.log(`${player.name} [${player.description}]: Life=${player.life}, Magic=${player.magic}, Position=${player.position}`);
    }
    round += 1;
  }

  const winner = players.find(p => !p.isDead());
  if (winner) {
    console.log(`Winner is ${winner.name} [${winner.description}]`);
  } else {
    console.log('No winners');
  }
}