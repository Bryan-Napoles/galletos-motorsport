import { mockProducts } from '../mocks/products.mock';

import type {
  Product,
  ProductDraft,
} from '../types/product';

const STORAGE_KEY = 'galletos-motorsport-products-v1';

/* =====================================
   LECTURA DE PRODUCTOS
===================================== */

function readProducts(): Product[] {
  try {
    const storedProducts =
      localStorage.getItem(STORAGE_KEY);

    if (storedProducts) {
      const parsed = JSON.parse(storedProducts);

      if (Array.isArray(parsed)) {
        return parsed as Product[];
      }
    }
  } catch (error) {
    console.warn(
      'No fue posible leer el inventario temporal.',
      error
    );
  }

  return structuredClone(mockProducts);
}

/* =====================================
   ALMACENAMIENTO TEMPORAL
===================================== */

function persistProducts(products: Product[]) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(products)
    );
  } catch {
    throw new Error(
      'No fue posible guardar los productos en el navegador.'
    );
  }
}

/* =====================================
   GENERACIÓN DE SLUG
===================================== */

function createSlug(name: string) {
  return (
    name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') ||
    'producto'
  );
}

function createUniqueSlug(
  name: string,
  products: Product[]
) {
  const baseSlug = createSlug(name);

  let slug = baseSlug;
  let counter = 2;

  while (
    products.some((product) => product.slug === slug)
  ) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
}

/* =====================================
   GENERACIÓN AUTOMÁTICA DE SKU
===================================== */

function generateSku(
  category: Product['category'],
  products: Product[]
): string {

  const prefixes: Record<Product['category'], string> = {
    rines: 'RIN',
    spoilers: 'SPO',
    defensas: 'DEF',
    refacciones: 'REF',
    accesorios: 'ACC',
    otros: 'OTR',
  };

  const prefix = prefixes[category] ?? 'OTR';

  const baseSku = `GAL-${prefix}-`;

  let maxNumber = 0;

  for (const product of products) {

    const sku = product.sku.trim().toUpperCase();

    if (!sku.startsWith(baseSku)) {
      continue;
    }

    const suffix = sku.slice(baseSku.length);

    // Únicamente aceptamos consecutivos numéricos.
    if (!/^\d+$/.test(suffix)) {
      continue;
    }

    const number = Number(suffix);

    if (
      Number.isSafeInteger(number) &&
      number > maxNumber
    ) {
      maxNumber = number;
    }
  }

  const nextNumber = maxNumber + 1;

  if (!Number.isSafeInteger(nextNumber)) {
    throw new Error(
      'No fue posible generar un nuevo SKU.'
    );
  }

  return `${baseSku}${String(nextNumber).padStart(3, '0')}`;
}

/* =====================================
   VALIDACIONES
===================================== */

function validateProduct(
  draft: ProductDraft,
  products: Product[],
  id?: string
) {

  if (!draft.name.trim()) {
    throw new Error(
      'El nombre del producto es obligatorio.'
    );
  }

  if (!draft.sku.trim()) {
    throw new Error(
      'El SKU es obligatorio.'
    );
  }

  const duplicateSku = products.some(
    (product) =>
      product.id !== id &&
      product.sku.trim().toUpperCase() ===
        draft.sku.trim().toUpperCase()
  );

  if (duplicateSku) {
    throw new Error(
      'Ya existe un producto con este SKU.'
    );
  }

  if (!draft.description.trim()) {
    throw new Error(
      'La descripción del producto es obligatoria.'
    );
  }

  if (draft.vehicles.length === 0) {
    throw new Error(
      'Selecciona al menos un vehículo compatible.'
    );
  }

  if (
    !Number.isInteger(draft.stock) ||
    draft.stock < 0
  ) {
    throw new Error(
      'El stock debe ser un número entero positivo o cero.'
    );
  }

  if (
    draft.price.mode === 'public' &&
    (
      !Number.isFinite(draft.price.amount) ||
      draft.price.amount <= 0
    )
  ) {
    throw new Error(
      'Ingresa un precio válido mayor a cero.'
    );
  }
}

/* =====================================
   REPOSITORIO DE PRODUCTOS
===================================== */

export const productRepository = {

  /* OBTENER TODOS LOS PRODUCTOS */

  list(): Product[] {
    return readProducts();
  },

  /* OBTENER UN PRODUCTO ESPECÍFICO */

  getById(id: string): Product | undefined {
    return readProducts().find(
      (product) => product.id === id
    );
  },

  /* CREAR O ACTUALIZAR PRODUCTO */

  save(
    draft: ProductDraft,
    id?: string
  ): Product {

    const products = readProducts();

    const existingProduct = id
      ? products.find((product) => product.id === id)
      : undefined;

    if (id && !existingProduct) {
      throw new Error('El producto no existe.');
    }

    /* GENERACIÓN AUTOMÁTICA DE SKU */

    // Al editar conservamos el SKU original.
    // Al registrar generamos un nuevo consecutivo.

    const sku =
      existingProduct?.sku ??
      generateSku(draft.category, products);

    const preparedDraft: ProductDraft = {
      ...draft,
      sku,
    };

    /* VALIDAR PRODUCTO */

    validateProduct(
      preparedDraft,
      products,
      id
    );

    /* PREPARAR PRODUCTO */

    const savedProduct: Product = {

      ...preparedDraft,

      id:
        existingProduct?.id ??
        crypto.randomUUID(),

      slug:
        existingProduct?.slug ??
        createUniqueSlug(
          preparedDraft.name,
          products
        ),

      createdAt:
        existingProduct?.createdAt ??
        new Date().toISOString(),

      name: preparedDraft.name.trim(),

      sku,

      description:
        preparedDraft.description.trim(),

      brand:
        preparedDraft.brand.trim() || 'Por confirmar',

    };

    /* ACTUALIZAR INVENTARIO */

    const updatedProducts = existingProduct

      ? products.map((product) =>
          product.id === existingProduct.id
            ? savedProduct
            : product
        )

      : [...products, savedProduct];

    /* GUARDAR PRODUCTOS */

    persistProducts(updatedProducts);

    return savedProduct;
  },

};