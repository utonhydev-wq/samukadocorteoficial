import test from 'node:test';
import assert from 'node:assert/strict';
import { getLiveBusinessStatus } from './businessHours';

// America/Sao_Paulo is UTC-3 (no DST since 2019).
// Example: Tuesday 2026-12-15 10:00 BRT = 2026-12-15T13:00:00Z
test('Tuesday at 10:00 BRT is open and closes at 18:30', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-15T13:00:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.currentDayIndex, 2);
  assert.equal(status.label, 'Aberto agora · fecha às 18:30');
  assert.equal(status.compactLabel, 'Aberto');
  assert.equal(status.heroLabel, 'Aberto agora • Fecha às 18:30');
});

test('Saturday at 18:29 BRT is still open', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-19T21:29:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.currentDayIndex, 6);
  assert.equal(status.compactLabel, 'Aberto');
});

test('Saturday at 18:30 BRT is closed and reopens Tuesday at 09:00', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-19T21:30:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.currentDayIndex, 6);
  assert.equal(status.label, 'Fechado agora · abre Terça às 09:00');
  assert.equal(status.compactLabel, 'Fechado');
  assert.equal(status.heroLabel, 'Fechado agora • Abre terça às 09:00');
});

test('Sunday at 12:00 BRT is closed and reopens Tuesday at 09:00', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-20T15:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.currentDayIndex, 0);
  assert.equal(status.label, 'Fechado agora · abre Terça às 09:00');
  assert.equal(status.heroLabel, 'Fechado agora • Abre terça às 09:00');
});

test('Monday at 14:00 BRT is closed and reopens tomorrow (Tuesday) at 09:00', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-14T17:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.currentDayIndex, 1);
  assert.equal(status.label, 'Fechado agora · abre Terça às 09:00');
  assert.equal(status.heroLabel, 'Fechado agora • Abre amanhã às 09:00');
});

test('Wednesday at 08:15 BRT is closed and opens today at 09:00', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-16T11:15:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.currentDayIndex, 3);
  assert.equal(status.label, 'Fechado agora · abre hoje às 09:00');
  assert.equal(status.heroLabel, 'Fechado agora • Abre hoje às 09:00');
});

test('Wednesday at 19:00 BRT is closed and opens tomorrow (Quinta) at 09:00', () => {
  const status = getLiveBusinessStatus(new Date('2026-12-16T22:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.label, 'Fechado agora · abre Quinta às 09:00');
  assert.equal(status.heroLabel, 'Fechado agora • Abre amanhã às 09:00');
});
