import Warrior from './Warrior.js';
import Axe from '../weapons/Axe.js';
import Knife from '../weapons/Knife.js';
import Arm from '../weapons/Arm.js';

export default class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.setWeaponSequence([Axe, Knife, Arm]);
    this.hitCounter = 0;
  }

  takeAttack(damage) {
    this.hitCounter += 1;
    if (this.hitCounter % 6 === 0 && this.getLuck() > 0.5) {
      damage /= 2;
    }
    super.takeAttack(damage);
  }
}