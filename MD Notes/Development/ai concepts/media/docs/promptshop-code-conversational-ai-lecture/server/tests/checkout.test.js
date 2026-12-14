import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotals, validateCheckout } from '../utils/checkout.js';
const valid = () => ({ customer: { name: ' Ada ', email: 'ada@example.com', address: '12 Test Street' }, items: [{ productId: 'abcdefabcdefabcdefabcdef', quantity: 1 }] });
test('shipping threshold and cent arithmetic', () => {
  assert.deepEqual(calculateTotals([{ priceCents: 2499, quantity: 3 }]), { subtotalCents: 7497, shippingCents: 500, totalCents: 7997 });
  assert.equal(calculateTotals([{ priceCents: 2500, quantity: 3 }]).shippingCents, 0);
  assert.equal(calculateTotals([]).totalCents, 0);
});
test('customer values are trimmed', () => assert.equal(validateCheckout(valid()).name, 'Ada'));
test('invalid quantities and empty carts are rejected', () => {
  for (const quantity of [0, -1, 1.5, 11, '2', null]) { const body = valid(); body.items[0].quantity = quantity; assert.throws(() => validateCheckout(body), /Quantity/); }
  assert.throws(() => validateCheckout({ ...valid(), items: [] }));
});
test('invalid IDs, duplicate products, and invalid customer values are rejected', () => {
  const duplicate = valid(); duplicate.items.push({ ...duplicate.items[0], productId: duplicate.items[0].productId.toUpperCase() });
  assert.throws(() => validateCheckout(duplicate), /Duplicate/);
  const invalid = valid(); invalid.items[0].productId = 'nope'; assert.throws(() => validateCheckout(invalid), /ID/);
  for (const customer of [{}, { ...valid().customer, name: ' ' }, { ...valid().customer, email: 'not-an-email' }]) assert.throws(() => validateCheckout({ ...valid(), customer }));
});
