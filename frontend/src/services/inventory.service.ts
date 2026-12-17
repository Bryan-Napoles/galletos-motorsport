import { productRepository } from './product.repository';

import type { ProductDraft } from '../types/product';

export const LOW_STOCK_LIMIT = 3;

export const inventoryService = {

  // Obtener todos los productos
  list() {
    return productRepository.list();
  },

  // Obtener producto por ID
  getById(id: string) {
    return productRepository.getById(id);
  },

  // Registrar producto
  create(draft: ProductDraft) {
    return productRepository.save(draft);
  },

  // Actualizar producto
  update(id: string, draft: ProductDraft) {
    return productRepository.save(draft, id);
  },

  // Estadísticas del dashboard
  getDashboard() {

    const products = productRepository.list();

    const recentProducts = [...products]
      .sort(
        (first, second) =>
          Date.parse(second.createdAt) -
          Date.parse(first.createdAt)
      )
      .slice(0, 5);

    const stockAlerts = products
      .filter(
        (product) =>
          product.stock <= LOW_STOCK_LIMIT
      )
      .sort(
        (first, second) =>
          first.stock - second.stock
      );

    return {

      totalProducts: products.length,

      availableProducts: products.filter(
        (product) => product.stock > 0
      ).length,

      outOfStockProducts: products.filter(
        (product) => product.stock <= 0
      ).length,

      featuredProducts: products.filter(
        (product) =>
          product.featured &&
          product.published
      ).length,

      publishedProducts: products.filter(
        (product) => product.published
      ).length,

      recentProducts,

      stockAlerts,

    };
  },

};