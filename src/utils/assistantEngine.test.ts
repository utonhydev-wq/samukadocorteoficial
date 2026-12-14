import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWhatsAppUrl, BUSINESS } from '../data/business';
import { generateAssistantReply, getWelcomeReply } from './assistantEngine';

const TUE_OPEN = new Date('2026-12-15T14:00:00Z'); // Tuesday 11:00 BRT
const MON_CLOSED = new Date('2026-12-14T14:00:00Z'); // Monday 11:00 BRT

test('buildWhatsAppUrl uses official wa.me base and encodes message cleanly', () => {
  const url = buildWhatsAppUrl("Olá! Vim pelo site da Samuka's Barbearia.");
  assert.ok(url.startsWith('https://wa.me/5581987791397?text='));
  assert.ok(url.includes(encodeURIComponent("Samuka's Barbearia")));
});

test('welcome message reflects live status and official WhatsApp', () => {
  const openMsg = getWelcomeReply(TUE_OPEN);
  assert.match(openMsg.text, /Aberto agora · fecha às 18:30/);
  assert.match(openMsg.text, /\(81\) 98779-1397/);

  const closedMsg = getWelcomeReply(MON_CLOSED);
  assert.match(closedMsg.text, /Fechado agora · abre Terça às 09:00/);
});

test('responds with exact Nevou / Platinado price (R$ 80,00) and contextual WhatsApp button', () => {
  const reply = generateAssistantReply('quanto custa o nevou?', TUE_OPEN);
  assert.match(reply.text, /Platinado \+ corte/);
  assert.match(reply.text, /R\$ 80,00/);
  const waLink = reply.links?.find((l) => l.isWhatsApp);
  assert.ok(waLink);
  assert.ok(waLink.href.startsWith('https://wa.me/5581987791397?text='));
  assert.ok(decodeURIComponent(waLink.href).includes('Platinado + corte'));
});

test('provides official WhatsApp (81) 98779-1397 when asked for contact without promising scheduled slots', () => {
  const reply = generateAssistantReply('qual o whatsapp de vocês?', TUE_OPEN);
  assert.match(reply.text, /\(81\) 98779-1397/);
  assert.match(reply.text, /ordem de chegada/i);
  const waLink = reply.links?.find((l) => l.isWhatsApp);
  assert.ok(waLink);
  assert.ok(waLink.href.startsWith('https://wa.me/5581987791397?text='));
});

test('mentions Two Brothers products without inventing prices and provides contextual WhatsApp button', () => {
  const reply = generateAssistantReply('voces vendem pomada two brothers?', TUE_OPEN);
  assert.match(reply.text, /Two Brothers/);
  assert.match(reply.text, /Pomada e Gel/);
  assert.doesNotMatch(reply.text, /R\$/);
  const waLink = reply.links?.find((l) => l.isWhatsApp);
  assert.ok(waLink);
  assert.ok(decodeURIComponent(waLink.href).includes('Two Brothers'));
});

test('returns official address, Maps link, and WhatsApp helper link', () => {
  const reply = generateAssistantReply('qual o endereço da barbearia?', MON_CLOSED);
  assert.match(reply.text, /Rua do Sol, Nº 26/);
  assert.match(reply.text, /54320-320/);
  assert.ok(reply.links?.some((l) => l.href === BUSINESS.links.maps));
  assert.ok(reply.links?.some((l) => l.isWhatsApp));
});

test('explains walk-in only policy when asked about booking and offers movement check via WhatsApp', () => {
  const reply = generateAssistantReply('precisa agendar horario?', TUE_OPEN);
  assert.match(reply.text, /ordem de chegada/i);
  assert.match(reply.text, /Aberto agora/);
  const waLink = reply.links?.find((l) => l.isWhatsApp);
  assert.ok(waLink);
  assert.ok(decodeURIComponent(waLink.href).includes('ordem de chegada'));
});
