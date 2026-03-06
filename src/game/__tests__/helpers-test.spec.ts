import { describe, it, expect } from 'vitest';
import { getRandom, isNewRichest } from '../helpers';

describe('getRandom', () => {
  it('retourne un élément contenu dans le tableau', () => {
    const items = ['a', 'b', 'c'];
    const result = getRandom(items);
    expect(items).toContain(result);
  });

  it('retourne le seul élément si le tableau a une entrée', () => {
    expect(getRandom([42])).toBe(42);
  });

  it('fonctionne avec des objets', () => {
    const items = [{ name: 'Luke' }, { name: 'Yoda' }];
    const result = getRandom(items);
    expect(items).toContain(result);
  });

  it('retourne toujours un élément du tableau sur plusieurs appels', () => {
    const items = [1, 2, 3, 4, 5];
    for (let i = 0; i < 20; i++) {
      expect(items).toContain(getRandom(items));
    }
  });
});

describe('isNewRichest', () => {
  it('retourne true si aucun plus riche n existe', () => {
    expect(isNewRichest(1000, null)).toBe(true);
  });

  it('retourne true si le joueur a plus de credits', () => {
    expect(isNewRichest(2000, { credits: 1500 })).toBe(true);
  });

  it('retourne false si le joueur a moins de credits', () => {
    expect(isNewRichest(1000, { credits: 1500 })).toBe(false);
  });

  it('retourne false si credits identiques', () => {
    expect(isNewRichest(1500, { credits: 1500 })).toBe(false);
  });
});
