import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDetailingEstimate,
  formatDaysRange,
  formatRub,
  formatWarrantyYears,
  validateBookingForm,
} from './detailingConfig';

test('calculates coupe full gloss package without addons accurately', () => {
  const result = calculateDetailingEstimate({
    vehicleClassId: 'coupe',
    packageId: 'full_gloss',
    addons: [],
  });

  assert.equal(result.totalPrice, 285000);
  assert.equal(result.minDays, 4);
  assert.equal(result.maxDays, 5);
  assert.equal(result.warrantyYears, 10);
  assert.equal(result.thicknessMicrons, 210);
  assert.equal(result.activeZones.length, 9);
});

test('applies SUV multiplier and deduplicates addon modules', () => {
  const result = calculateDetailingEstimate({
    vehicleClassId: 'suv',
    packageId: 'full_stealth',
    addons: ['windshield_armor', 'windshield_armor', 'wheels_ceramic'],
  });

  // 315000 * 1.24 = 390600 -> rounded to nearest 1000 = 391000
  assert.equal(result.baseAdjustedPrice, 391000);
  // 38000 + 24000 = 62000
  assert.equal(result.addonsTotal, 62000);
  assert.equal(result.totalPrice, 453000);
  assert.equal(result.minDays, 6);
  assert.equal(result.maxDays, 7);
});

test('validates booking form and rejects invalid inputs', () => {
  const invalid = validateBookingForm({
    name: 'А',
    phone: '123',
    carModel: '',
    preferredDate: '',
    notes: '',
  });

  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.carModel);

  const valid = validateBookingForm({
    name: 'Александр',
    phone: '+7 (999) 123-45-67',
    carModel: 'Porsche 911 GT3',
    preferredDate: '2026-12-20',
    notes: '',
  });

  assert.deepEqual(valid, {});
});

test('formats currency, day ranges, and warranty years cleanly', () => {
  assert.match(formatRub(285000), /285\s000\s₽/);
  assert.equal(formatDaysRange(4, 5), '4–5 дн.');
  assert.equal(formatDaysRange(3, 3), '3 дн.');
  assert.equal(formatWarrantyYears(1), '1 год');
  assert.equal(formatWarrantyYears(3), '3 года');
  assert.equal(formatWarrantyYears(7), '7 лет');
  assert.equal(formatWarrantyYears(10), '10 лет');
});
