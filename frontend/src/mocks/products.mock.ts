import accessoriesImage from '../assets/icons/accesorios.png';
import defensesImage from '../assets/icons/Defensa.png';
import otherProductsImage from '../assets/icons/otros-productos.png';
import partsImage from '../assets/icons/Refacciones.png';
import rimsImage from '../assets/icons/rines.png';
import spoilersImage from '../assets/icons/Spoilers.png';

import type { Product } from '../types/product';

// Datos ilustrativos; no representan existencias o precios vigentes.
export const mockProducts: Product[] = [
  {
    id: 'kit-refacciones-mantenimiento',
    slug: 'kit-refacciones-mantenimiento',
    sku: 'GAL-REF-001',
    brand: 'Por confirmar',
    condition: 'new',
    name: 'Kit de refacciones para mantenimiento',
    category: 'refacciones',
    vehicles: ['combis', 'urvans'],
    images: [{ id: 'kit-refacciones-mantenimiento-1', url: partsImage, alt: 'Ilustración referencial: Kit de refacciones para mantenimiento' }],
    description:
      'Piezas de muestra para mantenimiento y reparación de tu vehículo.',
    price: { mode: 'public', amount: 1250 },
    stock: 5,
    featured: true,
    published: true,
    createdAt: '2026-12-16',
  },
  {
    id: 'rines-deportivos',
    slug: 'rines-deportivos',
    sku: 'GAL-RIN-001',
    brand: 'Por confirmar',
    condition: 'new',
    name: 'Rines deportivos',
    category: 'rines',
    vehicles: ['otros'],
    images: [
  {
    id: 'rines-deportivos-1',
    url: rimsImage,
    alt: 'Ilustración referencial: Rines deportivos',
  },
  {
    id: 'rines-deportivos-2',
    url: rimsImage,
    alt: 'Segunda imagen de prueba',
  },
],
    description:
      'Dale una apariencia deportiva a tu proyecto con este juego de rines.',
    price: { mode: 'public', amount: 8900 },
    stock: 2,
    featured: true,
    published: true,
    createdAt: '2026-12-16',
  },
  {
    id: 'spoiler-deportivo',
    slug: 'spoiler-deportivo',
    sku: 'GAL-SPO-001',
    brand: 'Por confirmar',
    condition: 'new',
    name: 'Spoiler deportivo',
    category: 'spoilers',
    vehicles: ['otros'],
    images: [{ id: 'spoiler-deportivo-1', url: spoilersImage, alt: 'Ilustración referencial: Spoiler deportivo' }],
    description:
      'Accesorio exterior de muestra para complementar el estilo de tu auto.',
    price: { mode: 'quote' },
    stock: 3,
    featured: false,
    published: true,
    createdAt: '2026-12-16',
  },
  {
    id: 'juego-defensas-combi',
    slug: 'juego-defensas-combi',
    sku: 'GAL-DEF-001',
    brand: 'Por confirmar',
    condition: 'new',
    name: 'Juego de defensas para Combi',
    category: 'defensas',
    vehicles: ['combis'],
    images: [{ id: 'juego-defensas-combi-1', url: defensesImage, alt: 'Ilustración referencial: Juego de defensas para Combi' }],
    description:
      'Juego de defensas de muestra con acabado clásico para Volkswagen Combi.',
    price: { mode: 'public', amount: 4200 },
    stock: 0,
    featured: false,
    published: true,
    createdAt: '2026-12-16',
  },
  {
    id: 'accesorios-interior-vocho',
    slug: 'accesorios-interior-vocho',
    sku: 'GAL-ACC-001',
    brand: 'Por confirmar',
    condition: 'new',
    name: 'Accesorios para interior',
    category: 'accesorios',
    vehicles: ['vochos'],
    images: [{ id: 'accesorios-interior-vocho-1', url: accessoriesImage, alt: 'Ilustración referencial: Accesorios para interior' }],
    description:
      'Accesorios interiores de muestra para personalizar tu Volkswagen Vocho.',
    price: { mode: 'public', amount: 980 },
    stock: 7,
    featured: false,
    published: true,
    createdAt: '2026-12-16',
  },
  {
    id: 'otros-productos-automotrices',
    slug: 'otros-productos-automotrices',
    sku: 'GAL-OTR-001',
    brand: 'Por confirmar',
    condition: 'new',
    name: 'Accesorios para tu proyecto',
    category: 'otros',
    vehicles: ['combis', 'urvans', 'vochos', 'otros'],
    images: [{ id: 'otros-productos-automotrices-1', url: otherProductsImage, alt: 'Ilustración referencial: Accesorios para tu proyecto' }],
    description:
      'Una selección de productos automotrices para distintos proyectos.',
    price: { mode: 'public', amount: 1650 },
    stock: 4,
    featured: false,
    published: true,
    createdAt: '2026-12-16',
  },
];
