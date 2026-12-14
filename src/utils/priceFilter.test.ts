import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/business';
import { filterServices } from './priceFilter';

test('returns all 8 official services when query is empty and category is Todos', () => {
  const result = filterServices(SERVICES, '', 'Todos');
  assert.equal(result.length, 8);
});

test('filters by category Química & Cor accurately', () => {
  const result = filterServices(SERVICES, '', 'Química & Cor');
  assert.equal(result.length, 4);
  assert.deepEqual(
    result.map((s) => s.name),
    ['Luzes + corte', 'Reflexo + corte', 'Coloração + corte', 'Platinado + corte']
  );
});

test('matches accent-insensitive and synonym queries like nevou and pezinho', () => {
  const nevou = filterServices(SERVICES, 'NEVOU', 'Todos');
  assert.equal(nevou.length, 1);
  assert.equal(nevou[0].price, 80);

  const coloracao = filterServices(SERVICES, 'coloracao', 'Todos');
  assert.equal(coloracao.length, 1);
  assert.equal(coloracao[0].name, 'Coloração + corte');

  const pezinho = filterServices(SERVICES, 'pezinho', 'Corte & Barba');
  assert.equal(pezinho.length, 1);
  assert.equal(pezinho[0].name, 'Só cantinho');
});

test('returns empty array when no service matches', () => {
  const result = filterServices(SERVICES, 'massagem spa', 'Todos');
  assert.equal(result.length, 0);
});
