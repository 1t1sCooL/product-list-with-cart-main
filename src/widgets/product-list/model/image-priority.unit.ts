import { describe, expect, it } from 'vitest';
import { imagePriorityAt } from './image-priority';

describe('imagePriorityAt', () => {
  it('prioritises the first image, loads the rest of the first row eagerly and lazy-loads the others', () => {
    expect([0, 1, 2, 3, 8].map(imagePriorityAt)).toEqual(['high', 'auto', 'auto', 'lazy', 'lazy']);
  });
});
