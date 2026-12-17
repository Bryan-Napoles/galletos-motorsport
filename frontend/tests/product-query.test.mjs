import assert from 'node:assert/strict';
import test from 'node:test';
import { queryProducts } from '../src/features/products/productQuery.ts';

const base = {
  name: 'Defensa clásica', description: 'Pieza de muestra',
  sku: 'GAL-DEF-001', brand: 'Demo', category: 'defensas',
  vehicles: ['combis'], published: true, featured: false,
  stock: 4, price: { mode: 'public', amount: 1600 },
};
const items = [
  { ...base, id: 'a', featured: true },
  { ...base, id: 'b', price: { mode: 'public', amount: 400 }, stock: 0 },
  { ...base, id: 'c', price: { mode: 'quote' }, vehicles: ['urvans'] },
  { ...base, id: 'd', published: false, price: { mode: 'public', amount: 100 } },
];
const labels = { category: id => id, vehicle: id => id };
const list = overrides => queryProducts(items, {
  search: '', category: 'todos', vehicle: 'todos',
  availability: 'todos', sortOrder: 'featured', ...overrides,
}, labels).map(item => item.id);

test('oculta productos no publicados y prioriza destacados', () => {
  assert.deepEqual(list({}), ['a', 'b', 'c']);
});

test('combina vehículo, categoría y disponibilidad', () => {
  assert.deepEqual(list({
    vehicle: 'combis', category: 'defensas', availability: 'available',
  }), ['a']);
});

test('busca sin distinguir acentos y admite SKU', () => {
  assert.deepEqual(list({ search: 'CLASICA' }), ['a', 'b', 'c']);
  assert.deepEqual(list({ search: 'gal-def-001', availability: 'unavailable' }), ['b']);
});

test('ordena precios en ambos sentidos y deja las cotizaciones al final', () => {
  assert.deepEqual(list({ sortOrder: 'price-asc' }), ['b', 'a', 'c']);
  assert.deepEqual(list({ sortOrder: 'price-desc' }), ['a', 'b', 'c']);
  assert.deepEqual(items.map(p => p.id), ['a', 'b', 'c', 'd']);
});

test('devuelve vacío cuando no hay resultados', () => {
  assert.deepEqual(list({ vehicle: 'vochos' }), []);
});
