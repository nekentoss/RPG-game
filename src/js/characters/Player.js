import Arm from '../weapons/Arm.js';

export default class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
    this.weaponIndex = 0;
    this.weaponSequence = [Arm];
  }

  setWeaponSequence(sequence) {
    this.weaponSequence = sequence;
    this.weaponIndex = 0;
    this.weapon = new sequence[0]();
  }

  getLuck() {
    return (Math.random() * 100 + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range) return 0;
    const weaponDamage = this.weapon.getDamage();
    return ((this.attack + weaponDamage) * this.getLuck()) / distance;
  }

  takeDamage(damage) {
    this.life -= damage;
    if (this.life < 0) this.life = 0;
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    this.position -= Math.min(Math.abs(distance), this.speed);
  }

  moveRight(distance) {
    this.position += Math.min(Math.abs(distance), this.speed);
  }

  move(distance) {
    if (distance < 0) this.moveLeft(-distance);
    else this.moveRight(distance);
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return;
    }
    if (this.dodged()) return;
    this.takeDamage(damage);
    this.checkWeapon();
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) return;
    if (this.weaponIndex >= this.weaponSequence.length - 1) return;
    this.weaponIndex += 1;
    this.weapon = new this.weaponSequence[this.weaponIndex]();
  }

  tryAttack(enemy) {
    const samePosition = this.position === enemy.position;
    let distance = Math.abs(this.position - enemy.position);
    if (distance === 0) distance = 1;
    if (distance > this.weapon.range) return;

    this.weapon.takeDamage(10 * this.getLuck());
    this.checkWeapon();

    const damage = this.getDamage(distance);
    if (samePosition) {
      enemy.moveRight(1);
      enemy.takeAttack(damage * 2);
      return;
    }

    enemy.takeAttack(damage);
  }

  chooseEnemy(players) {
    const alive = players.filter((p) => !p.isDead() && p !== this);
    if (alive.length === 0) return this;
    return alive.reduce((minP, cur) => (cur.life < minP.life ? cur : minP), alive[0]);
  }

  moveToEnemy(enemy) {
    const delta = enemy.position - this.position;
    if (delta > 0) this.moveRight(delta);
    if (delta < 0) this.moveLeft(-delta);
  }

  turn(players) {
    if (this.isDead()) return;
    const enemy = this.chooseEnemy(players);
    if (enemy === this) return;
    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}