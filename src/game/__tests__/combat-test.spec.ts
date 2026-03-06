import { describe, it, expect, vi } from 'vitest';
import {
  randomBetween,
  doesHit,
  calculateHullDamage,
  calculateFirepowerLoss,
  calculateEnergyLoss,
  applyAttack,
  resolveCombat,
  canFight,
  isEnemyDefeated,
  collectCredits,
  gainExperience,
  buildVictoryMessage,
  type Fighter,
  isPlayerDefeated,
  didEnemyFlee,
  isPlayerOutOfEnergy,
  buildDefeatDestroyedMessage,
  buildDefeatEnergyMessage,
  buildReturnToBaseMessage,
  applyThrusters,
  canActivateThrusters,
  calculateThrusterEnergyLoss,
  applyRepair,
  canRepair,
} from '../combat';

function makeFighter(piloting: number, rocket: number, battery: number, destruction: number): Fighter {
  return {
    character: { name: 'Test', piloting, credits: 1000 },
    ship:      { name: 'Ship', rocket, battery, destruction },
  };
}

describe('randomBetween', () => {
  it('retourne une valeur dans l\'intervalle', () => {
    for (let i = 0; i < 50; i++) {
      const result = randomBetween(3, 5);
      expect(result).toBeGreaterThanOrEqual(3);
      expect(result).toBeLessThanOrEqual(5);
    }
  });

  it('retourne exactement la valeur si min === max', () => {
    expect(randomBetween(4, 4)).toBe(4);
  });
});

describe('doesHit', () => {
  it('touche toujours avec un piloting de 100', () => {
    for (let i = 0; i < 20; i++) {
      expect(doesHit(100)).toBe(true);
    }
  });

  it('ne touche jamais avec un piloting de 0', () => {
    for (let i = 0; i < 20; i++) {
      expect(doesHit(0)).toBe(false);
    }
  });
});

describe('calculateHullDamage', () => {
  it('retourne 1% par tranche de 5% de destruction', () => {
    expect(calculateHullDamage(50)).toBe(10);
    expect(calculateHullDamage(100)).toBe(20);
    expect(calculateHullDamage(0)).toBe(0);
  });

  it('ignore le reste (tranche incomplète)', () => {
    expect(calculateHullDamage(7)).toBe(1);
    expect(calculateHullDamage(4)).toBe(0);
  });
});

describe('calculateFirepowerLoss', () => {
  it('retourne une valeur entre 0 et 5', () => {
    for (let i = 0; i < 50; i++) {
      const result = calculateFirepowerLoss();
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(5);
    }
  });
});

describe('calculateEnergyLoss', () => {
  it('retourne une valeur entre 3 et 5', () => {
    for (let i = 0; i < 50; i++) {
      const result = calculateEnergyLoss();
      expect(result).toBeGreaterThanOrEqual(3);
      expect(result).toBeLessThanOrEqual(5);
    }
  });
});


describe('applyAttack', () => {
  it('réduit toujours la batterie de la cible (3-5)', () => {
    const attacker = makeFighter(0, 100, 100, 50);
    const target   = makeFighter(50, 100, 100, 50);
    const result   = applyAttack(attacker, target);
    expect(result.battery).toBeLessThanOrEqual(97);
    expect(result.battery).toBeGreaterThanOrEqual(95);
  });

  it('réduit le rocket et destruction si attaque touche (piloting 100)', () => {
    const attacker = makeFighter(100, 100, 100, 50);
    const target   = makeFighter(50, 100, 100, 50);
    const result   = applyAttack(attacker, target);
    expect(result.rocket).toBeLessThan(100);
    expect(result.destruction).toBeLessThanOrEqual(50);
  });

  it('ne réduit pas rocket si attaque manque (piloting 0)', () => {
    const attacker = makeFighter(0, 100, 100, 50);
    const target   = makeFighter(50, 100, 100, 50);
    const result   = applyAttack(attacker, target);
    expect(result.rocket).toBe(100);
  });

  it('ne descend pas sous 0', () => {
    const attacker = makeFighter(100, 100, 100, 100);
    const target   = makeFighter(50, 0, 2, 0);
    const result   = applyAttack(attacker, target);
    expect(result.battery).toBeGreaterThanOrEqual(0);
    expect(result.rocket).toBeGreaterThanOrEqual(0);
    expect(result.destruction).toBeGreaterThanOrEqual(0);
  });

  it('ne modifie pas le ship original (immutabilité)', () => {
    const attacker = makeFighter(100, 100, 100, 50);
    const target   = makeFighter(50, 100, 100, 50);
    applyAttack(attacker, target);
    expect(target.ship.battery).toBe(100);
    expect(target.ship.rocket).toBe(100);
  });
});

describe('resolveCombat', () => {
  it('retourne deux ships mis à jour', () => {
    const player = makeFighter(100, 100, 100, 50);
    const enemy  = makeFighter(100, 100, 100, 50);
    const { playerShip, enemyShip } = resolveCombat(player, enemy);
    expect(playerShip.battery).toBeLessThan(100);
    expect(enemyShip.battery).toBeLessThan(100);
  });

  it('ne modifie pas les fighters originaux', () => {
    const player = makeFighter(100, 100, 100, 50);
    const enemy  = makeFighter(100, 100, 100, 50);
    resolveCombat(player, enemy);
    expect(player.ship.battery).toBe(100);
    expect(enemy.ship.battery).toBe(100);
  });
});

describe('canFight', () => {
  it('retourne true si batterie >= 5', () => {
    const fighter = makeFighter(50, 100, 5, 50);
    expect(canFight(fighter.ship)).toBe(true);
  });

  it('retourne false si batterie < 5', () => {
    const fighter = makeFighter(50, 100, 4, 50);
    expect(canFight(fighter.ship)).toBe(false);
  });

  it('retourne false si batterie est 0', () => {
    const fighter = makeFighter(50, 100, 0, 50);
    expect(canFight(fighter.ship)).toBe(false);
  });

describe('isEnemyDefeated', () => {
  it('retourne true si rocket est 0', () => {
    expect(isEnemyDefeated(makeFighter(50, 0, 50, 50).ship)).toBe(true);
  });

  it('retourne true si rocket est negatif', () => {
    expect(isEnemyDefeated(makeFighter(50, -1, 50, 50).ship)).toBe(true);
  });

  it('retourne false si rocket est superieur a 0', () => {
    expect(isEnemyDefeated(makeFighter(50, 1, 50, 50).ship)).toBe(false);
  });
});

describe('collectCredits', () => {
  it('additionne les credits du joueur et de l ennemi', () => {
    expect(collectCredits(1000, 500)).toBe(1500);
  });

  it('fonctionne si le joueur n a pas de credits', () => {
    expect(collectCredits(0, 750)).toBe(750);
  });
});

describe('isPlayerDefeated', () => {
  it('retourne true si rocket est 0', () => {
    expect(isPlayerDefeated(makeFighter(50, 0, 50, 50).ship)).toBe(true);
  });

  it('retourne true si rocket est negatif', () => {
    expect(isPlayerDefeated(makeFighter(50, -1, 50, 50).ship)).toBe(true);
  });

  it('retourne false si rocket est superieur a 0', () => {
    expect(isPlayerDefeated(makeFighter(50, 1, 50, 50).ship)).toBe(false);
  });
});

describe('didEnemyFlee', () => {
  it('retourne true si batterie <= 5', () => {
    expect(didEnemyFlee(makeFighter(50, 100, 5, 50).ship)).toBe(true);
    expect(didEnemyFlee(makeFighter(50, 100, 0, 50).ship)).toBe(true);
  });

  it('retourne false si batterie > 5', () => {
    expect(didEnemyFlee(makeFighter(50, 100, 6, 50).ship)).toBe(false);
  });
});

describe('gainExperience', () => {
  it('ajoute 5 pourcent d experience', () => {
    expect(gainExperience(70)).toBe(75);
  });

  it('ne depasse pas 100', () => {
    expect(gainExperience(98)).toBe(100);
  });

  it('reste a 100 si deja au maximum', () => {
    expect(gainExperience(100)).toBe(100);
  });
});

describe('calculateThrusterEnergyLoss', () => {
  it('retourne une valeur entre 5 et 15', () => {
    for (let i = 0; i < 50; i++) {
      const result = calculateThrusterEnergyLoss();
      expect(result).toBeGreaterThanOrEqual(5);
      expect(result).toBeLessThanOrEqual(15);
    }
  });
});

describe('canActivateThrusters', () => {
  it('retourne true si batterie >= 20', () => {
    expect(canActivateThrusters(makeFighter(50, 100, 20, 50).ship)).toBe(true);
  });

  it('retourne false si batterie < 20', () => {
    expect(canActivateThrusters(makeFighter(50, 100, 19, 50).ship)).toBe(false);
  });
});

describe('applyThrusters', () => {
  it('reduit la batterie de 5 a 15', () => {
    const ship = makeFighter(50, 100, 50, 50).ship;
    const result = applyThrusters(ship);
    expect(result.battery).toBeLessThanOrEqual(45);
    expect(result.battery).toBeGreaterThanOrEqual(35);
  });

  it('ne descend pas sous 0', () => {
    const ship = makeFighter(50, 100, 3, 50).ship;
    const result = applyThrusters(ship);
    expect(result.battery).toBeGreaterThanOrEqual(0);
  });

  it('ne modifie pas le ship original (immutabilite)', () => {
    const ship = makeFighter(50, 100, 50, 50).ship;
    applyThrusters(ship);
    expect(ship.battery).toBe(50);
  });
});

describe('canRepair', () => {
  it('retourne true si credits >= 250 et rocket < 100', () => {
    expect(canRepair(makeFighter(50, 90, 50, 50).ship, 250)).toBe(true);
  });

  it('retourne false si credits < 250', () => {
    expect(canRepair(makeFighter(50, 90, 50, 50).ship, 249)).toBe(false);
  });

  it('retourne false si rocket est deja a 100', () => {
    expect(canRepair(makeFighter(50, 100, 50, 50).ship, 500)).toBe(false);
  });

  it('retourne false si credits insuffisants ET rocket < 100', () => {
    expect(canRepair(makeFighter(50, 90, 50, 50).ship, 0)).toBe(false);
  });
});

describe('applyRepair', () => {
  it('ajoute 5% a rocket et soustrait 250 credits', () => {
    const ship = makeFighter(50, 80, 50, 50).ship;
    const { ship: repairedShip, credits } = applyRepair(ship, 500);
    expect(repairedShip.rocket).toBe(85);
    expect(credits).toBe(250);
  });

  it('ne depasse pas 100 sur rocket', () => {
    const ship = makeFighter(50, 98, 50, 50).ship;
    const { ship: repairedShip } = applyRepair(ship, 500);
    expect(repairedShip.rocket).toBe(100);
  });

  it('ne modifie pas le ship original (immutabilite)', () => {
    const ship = makeFighter(50, 80, 50, 50).ship;
    applyRepair(ship, 500);
    expect(ship.rocket).toBe(80);
  });
});

describe('buildVictoryMessage', () => {
  it('genere le bon message de victoire', () => {
    expect(buildVictoryMessage('Starkiller', 'Thanaton', 500))
      .toBe('Victoire - Starkiller a vaincu Thanaton (+500 CG)');
  });
});
});

describe('isPlayerOutOfEnergy', () => {
  it('retourne true si batterie est 0', () => {
    expect(isPlayerOutOfEnergy(makeFighter(50, 100, 0, 50).ship)).toBe(true);
  });

  it('retourne false si batterie > 0', () => {
    expect(isPlayerOutOfEnergy(makeFighter(50, 100, 1, 50).ship)).toBe(false);
  });
});

describe('buildDefeatDestroyedMessage', () => {
  it('genere le bon message', () => {
    expect(buildDefeatDestroyedMessage('Aayla Secura', 'Revan'))
      .toBe('Défaite - Aayla Secura a été détruit par Revan');
  });
});

describe('buildDefeatEnergyMessage', () => {
  it('genere le bon message', () => {
    expect(buildDefeatEnergyMessage('Aayla Secura'))
      .toBe('Défaite - Aayla Secura était en rupture d\'énergie');
  });
});

describe('buildReturnToBaseMessage', () => {
  it('genere le bon message', () => {
    expect(buildReturnToBaseMessage('Aayla Secura', 1000))
      .toBe('Retour à la base - Aayla Secura possède 1000 CG');
  });
});
