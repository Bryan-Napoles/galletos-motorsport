import type { Product } from '../../types/product';

export type SortOrder = 'featured' | 'price-asc' | 'price-desc';
export type Availability = 'todos' | 'available' | 'unavailable';

export interface ProductQuery {
  search: string;
  category: string;
  vehicle: string;
  availability: Availability;
  sortOrder: SortOrder;
}

export interface ProductLabels {
  category: (id: Product['category']) => string;
  vehicle: (id: Product['vehicles'][number]) => string;
}

function normalize(value: string): string {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es-MX').trim();
}

export function queryProducts(
  products: readonly Product[],
  query: ProductQuery,
  labels: ProductLabels,
): Product[] {
  const search = normalize(query.search);

  return products.filter((product) => {
    if (!product.published) return false;
    const text = normalize([
      product.name,
      product.description,
      product.sku,
      product.brand,
      labels.category(product.category),
      ...product.vehicles.map(labels.vehicle),
    ].join(' '));

    return (
      (query.category === 'todos' || product.category === query.category) &&
      (query.vehicle === 'todos' || product.vehicles.some(id => id === query.vehicle)) &&
      (query.availability === 'todos' ||
        (query.availability === 'available' && product.stock > 0) ||
        (query.availability === 'unavailable' && product.stock <= 0)) &&
      text.includes(search)
    );
  }).sort((first, second) => {
    if (query.sortOrder === 'featured') {
      return Number(second.featured) - Number(first.featured);
    }

    // Las cotizaciones no tienen precio comparable; aparecen al final.
    if (first.price.mode === 'quote') return second.price.mode === 'quote' ? 0 : 1;
    if (second.price.mode === 'quote') return -1;

    const difference = first.price.amount - second.price.amount;
    return query.sortOrder === 'price-asc' ? difference : -difference;
  });
}
