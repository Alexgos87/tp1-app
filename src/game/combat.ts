import { starships } from '@/data/starships';
import { jedis }     from '@/data/jedis';

export type Character = (typeof jedis)[number] & { piloting: number; credits: number };
export type Ship      = (typeof starships)[number] & {
  rocket:      number;
  battery:     number;
  destruction: number;
};

export interface Fighter {
  character: Character;
  ship:      Ship;
}

export function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function doesHit(piloting: number): boolean {
  return randomBetween(1, 100) <= piloting;
}
export function calculateHullDamage(destruction: number): number {
  return Math.floor(destruction / 5);
}

export function calculateFirepowerLoss(): number {
  return randomBetween(0, 5);
}

export function calculateEnergyLoss(): number {
  return randomBetween(3, 5);
}

export function applyAttack(attacker: Fighter, target: Fighter): Ship {
  const targetShip = { ...target.ship };

  targetShip.battery = Math.max(0, targetShip.battery - calculateEnergyLoss());

  if (doesHit(attacker.character.piloting)) {
    targetShip.rocket      = Math.max(0, targetShip.rocket - calculateHullDamage(attacker.ship.destruction));
    targetShip.destruction = Math.max(0, targetShip.destruction - calculateFirepowerLoss());
  }

  return targetShip;
}

export function resolveCombat(player: Fighter, enemy: Fighter): {
  playerShip: Ship;
  enemyShip:  Ship;
} {
  const updatedEnemyShip  = applyAttack(player, enemy);

  const updatedPlayerShip = applyAttack(enemy, player);

  return {
    playerShip: updatedPlayerShip,
    enemyShip:  updatedEnemyShip,
  };
}

export function canFight(playerShip: Ship): boolean {
  return playerShip.battery >= 5;
}

export function isEnemyDefeated(enemyShip: Ship): boolean {
  return enemyShip.rocket <= 0;
}

export function collectCredits(playerCredits: number, enemyCredits: number): number {
  return playerCredits + enemyCredits;
}

export function gainExperience(piloting: number): number {
  if (piloting >= 100) return 100;
  return Math.min(100, piloting + 5);
}

export function isPlayerDefeated(playerShip: Ship): boolean {
  return playerShip.rocket <= 0;
}

export function isPlayerOutOfEnergy(playerShip: Ship): boolean {
  return playerShip.battery <= 0;
}

export function didEnemyFlee(enemyShip: Ship): boolean {
  return enemyShip.battery <= 5;
}

export function calculateThrusterEnergyLoss(): number {
  return randomBetween(5, 15);
}

export function canActivateThrusters(playerShip: Ship): boolean {
  return playerShip.battery >= 20;
}

export function applyThrusters(playerShip: Ship): Ship {
  return {
    ...playerShip,
    battery: Math.max(0, playerShip.battery - calculateThrusterEnergyLoss()),
  };
}

export function canRepair(playerShip: Ship, playerCredits: number): boolean {
  return playerCredits >= 250 && playerShip.rocket < 100;
}

export function applyRepair(playerShip: Ship, playerCredits: number): { ship: Ship; credits: number } {
  return {
    ship:    { ...playerShip, rocket: Math.min(100, playerShip.rocket + 5) },
    credits: playerCredits - 250,
  };
}

export function buildVictoryMessage(playerName: string, enemyName: string, enemyCredits: number): string {
  return `Victoire - ${playerName} a vaincu ${enemyName} (+${enemyCredits} CG)`;
}

export function buildDefeatDestroyedMessage(playerName: string, enemyName: string): string {
  return `Défaite - ${playerName} a été détruit par ${enemyName}`;
}

export function buildDefeatEnergyMessage(playerName: string): string {
  return `Défaite - ${playerName} était en rupture d'énergie`;
}

export function buildReturnToBaseMessage(playerName: string, credits: number): string {
  return `Retour à la base - ${playerName} possède ${credits} CG`;
}
