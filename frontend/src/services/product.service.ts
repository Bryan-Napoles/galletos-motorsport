import {
  productCategories,
  vehicleCategories,
} from '../config/catalog';

import { productRepository } from './product.repository';

import { queryProducts } from '../features/products/productQuery';
import type { ProductQuery } from '../features/products/productQuery';

export const productLabels = {

  category: (id: (typeof productCategories)[number]['id']) =>
    productCategories.find(
      (item) => item.id === id
    )?.name ?? id,

  vehicle: (id: (typeof vehicleCategories)[number]['id']) =>
    vehicleCategories.find(
      (item) => item.id === id
    )?.name ?? id,

};

export const productService = {

  list(query: ProductQuery) {
    return queryProducts(
      productRepository.list(),
      query,
      productLabels
    );
  },

  getBySlug(slug: string) {
    return productRepository.list().find(
      (product) =>
        product.published &&
        product.slug === slug
    );
  },

  getFeatured() {
    return productRepository.list().filter(
      (product) =>
        product.published &&
        product.featured
    );
  },

  getLatest(
    limit = 3,
    excludedIds: readonly string[] = []
  ) {
    return productRepository
      .list()
      .filter(
        (product) =>
          product.published &&
          !excludedIds.includes(product.id)
      )
      .sort(
        (first, second) =>
          Date.parse(second.createdAt) -
          Date.parse(first.createdAt)
      )
      .slice(0, Math.max(0, limit));
  },

};