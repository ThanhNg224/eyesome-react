import assert from 'node:assert/strict';
import test from 'node:test';
import { filterByPriceRange, filterBySearch, sortByPrice } from '../src/utils/filterUtils.js';

test('search, price filtering, and sorting preserve catalog rows and ordering', () => {
  const products = [
    { name: 'Round Glasses', newPrice: 300 },
    { name: 'Reading Glasses', newPrice: 180 },
    { name: 'Sunglasses', newPrice: 700 },
  ];
  const matches = filterByPriceRange(300, filterBySearch('GLASSES', products));
  assert.deepEqual(sortByPrice('low_to_high', matches).map(x => x.newPrice), [180, 300]);
  assert.deepEqual(products.map(x => x.newPrice), [300, 180, 700]);
});
