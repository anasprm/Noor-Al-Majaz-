import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildWhatsAppUrl,
  containsSensitiveInfo,
  normalizeWhatsAppNumber,
  safeHandoffQuestion,
  shouldOfferHandoff,
} from '../src/whatsapp.mjs';

test('validates and normalizes UAE WhatsApp numbers', () => {
  assert.equal(normalizeWhatsAppNumber('+971 55 235 3893'), '971552353893');
  assert.equal(normalizeWhatsAppNumber('971-55-235-3893'), '971552353893');
  assert.equal(normalizeWhatsAppNumber('0552353893'), null);
  assert.equal(normalizeWhatsAppNumber('971123'), null);
  assert.equal(normalizeWhatsAppNumber(null), null);
});

test('offers handoff only for applicable business-confirmation questions', () => {
  assert.equal(shouldOfferHandoff('What is your WhatsApp number?'), true);
  assert.equal(shouldOfferHandoff('How much do you charge for visa preparation?'), true);
  assert.equal(shouldOfferHandoff('Can I visit today and check the opening hours?'), true);
  assert.equal(shouldOfferHandoff('I need to speak to a human'), true);
  assert.equal(shouldOfferHandoff('كم تكلفة خدمة التأشيرة؟'), true);
  assert.equal(shouldOfferHandoff('هل المركز مفتوح اليوم؟'), true);
  assert.equal(shouldOfferHandoff('How do I renew a UAE residence visa?'), false);
  assert.equal(shouldOfferHandoff('My passport number is A1234567'), false);
});

test('omits sensitive question content from handoff context', () => {
  assert.equal(containsSensitiveInfo('Passport A1234567'), true);
  assert.equal(containsSensitiveInfo('My Emirates ID is 784-1234-1234567-1'), true);
  assert.equal(containsSensitiveInfo('My OTP is 123456'), true);
  assert.equal(containsSensitiveInfo('رقم جواز السفر'), true);
  assert.equal(containsSensitiveInfo('بيانات الدفع الخاصة بي'), true);
  assert.equal(safeHandoffQuestion('Visa fees please'), 'Visa fees please');
  assert.equal(safeHandoffQuestion('My passport number is A1234567'), '');
});

test('generates encoded WhatsApp URLs without sending automatically', () => {
  assert.equal(buildWhatsAppUrl('+971 55 235 3893', '', 'en'),
    'https://wa.me/971552353893?text=Hello%20Noor%20Al%20Majaz%20Typing%20Center.%20I%20would%20like%20to%20enquire%20about%20your%20services.');
  assert.equal(buildWhatsAppUrl('+971 55 235 3893', 'What are the visa fees?', 'en'),
    'https://wa.me/971552353893?text=Hello%20Noor%20Al%20Majaz%20Typing%20Center.%20I%20would%20like%20to%20enquire%20about%20your%20services.%20My%20question%20is%3A%20What%20are%20the%20visa%20fees%3F');
  assert.equal(buildWhatsAppUrl('+971 55 235 3893', 'ما هي الرسوم؟', 'ar').includes('%D9%85%D8%B1%D8%AD%D8%A8%D8%A7'), true);
  assert.equal(buildWhatsAppUrl('0552353893', 'What are the visa fees?', 'en'), null);
  assert.equal(buildWhatsAppUrl('971552353893', 'Passport A1234567', 'en').includes('A1234567'), false);
});
