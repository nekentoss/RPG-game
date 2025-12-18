import { play } from './js/game.js';
import Warrior from './js/characters/Warrior.js';
import Archer from './js/characters/Archer.js';
import Mage from './js/characters/Mage.js';
import Dwarf from './js/characters/Dwarf.js';
import Crossbowman from './js/characters/Crossbowman.js';
import Demiurge from './js/characters/Demiurge.js';

const players = [
  new Warrior(0, 'Вася'),
  new Archer(5, 'Петя'),
  new Mage(10, 'Леша'),
  new Dwarf(15, 'Иван'),
  new Crossbowman(20, 'Коля'),
  new Demiurge(25, 'Паша')
];

play(players);