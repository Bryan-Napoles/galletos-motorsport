import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';

import { business } from '../../config/business';
import {
  productCategories,
  vehicleCategories,
} from '../../config/catalog';
import { catalogProducts } from './catalogProducts';

import './catalog.css';

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

const currencyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const selectedCategory = searchParams.get('categoria') ?? 'todos';
  const selectedVehicle = searchParams.get('vehiculo') ?? 'todos';
  const whatsappNumber = business.contact.whatsapp.replace(/\D/g, '');

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('es-MX');

    return catalogProducts
      .filter((product) => {
        const category = productCategories.find(
          (item) => item.id === product.category,
        );
        const searchableText = [
          product.name,
          product.description,
          category?.name ?? '',
          ...product.vehicles.map(
            (vehicleId) =>
              vehicleCategories.find((vehicle) => vehicle.id === vehicleId)
                ?.name ?? '',
          ),
        ]
          .join(' ')
          .toLocaleLowerCase('es-MX');

        return (
          (selectedCategory === 'todos' ||
            product.category === selectedCategory) &&
          (selectedVehicle === 'todos' ||
            product.vehicles.some(
              (vehicleId) => vehicleId === selectedVehicle,
            )) &&
          (!normalizedSearch || searchableText.includes(normalizedSearch))
        );
      })
      .sort((first, second) => {
        if (sortOrder === 'price-asc') {
          return first.price - second.price;
        }

        if (sortOrder === 'price-desc') {
          return second.price - first.price;
        }

        return 0;
      });
  }, [searchTerm, selectedCategory, selectedVehicle, sortOrder]);

  const updateFilter = (key: 'categoria' | 'vehiculo', value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value === 'todos') {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }

    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSortOrder('featured');
    setSearchParams({});
  };

  const getWhatsAppUrl = (productName: string) => {
    if (!whatsappNumber) {
      return undefined;
    }

    const message = `Hola, me interesa ${productName}. ¿Me pueden compartir disponibilidad y precio vigente?`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <main className="catalog-page">
      <header className="catalog-hero">
        <span className="catalog-eyebrow">GALLETO'S MOTORSPORT · CATÁLOGO</span>
        <h1>
          Encuentra tu
          <span> siguiente pieza.</span>
        </h1>
        <p>
          Explora productos para tu vehículo, revisa precios de referencia y
          consúltanos por la pieza que buscas.
        </p>
      </header>

      <section className="catalog-content" aria-label="Catálogo de productos">
        <div className="catalog-demo-notice" role="note">
          <i className="pi pi-info-circle" aria-hidden="true" />
          <span>
            Catálogo de muestra: productos, imágenes y precios son referenciales.
            No se realizan compras en línea.
          </span>
        </div>

        <div className="catalog-toolbar">
          <label className="catalog-search">
            <span className="sr-only">Buscar productos</span>
            <i className="pi pi-search" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Buscar pieza o vehículo"
            />
          </label>

          <label className="catalog-select">
            <span className="sr-only">Filtrar por categoría</span>
            <select
              value={selectedCategory}
              onChange={(event) =>
                updateFilter('categoria', event.target.value)
              }
            >
              <option value="todos">Todas las categorías</option>
              {productCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="catalog-select">
            <span className="sr-only">Filtrar por vehículo</span>
            <select
              value={selectedVehicle}
              onChange={(event) => updateFilter('vehiculo', event.target.value)}
            >
              <option value="todos">Todos los vehículos</option>
              {vehicleCategories.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.name}
                </option>
              ))}
            </select>
          </label>

          <label className="catalog-select">
            <span className="sr-only">Ordenar productos</span>
            <select
              value={sortOrder}
              onChange={(event) => {
                const nextSortOrder = event.target.value;

                if (
                  nextSortOrder === 'featured' ||
                  nextSortOrder === 'price-asc' ||
                  nextSortOrder === 'price-desc'
                ) {
                  setSortOrder(nextSortOrder);
                }
              }}
            >
              <option value="featured">Orden recomendado</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </label>
        </div>

        <div className="catalog-results">
          <p aria-live="polite">
            {visibleProducts.length}{' '}
            {visibleProducts.length === 1 ? 'producto' : 'productos'}
          </p>
          <button type="button" onClick={clearFilters}>
            Limpiar filtros
          </button>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="catalog-grid">
            {visibleProducts.map((product) => {
              const category = productCategories.find(
                (item) => item.id === product.category,
              );
              const compatibleVehicles = product.vehicles
                .map(
                  (vehicleId) =>
                    vehicleCategories.find(
                      (vehicle) => vehicle.id === vehicleId,
                    )?.name,
                )
                .filter(Boolean)
                .join(', ');
              const whatsappUrl = getWhatsAppUrl(product.name);

              return (
                <article className="catalog-card" key={product.id}>
                  <div className="catalog-card-image">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <span className="catalog-card-category">
                      {category?.name}
                    </span>
                  </div>

                  <div className="catalog-card-body">
                    <p className="catalog-card-vehicle">
                      <i className="pi pi-car" aria-hidden="true" />
                      Compatible con: {compatibleVehicles}
                    </p>
                    <h2>{product.name}</h2>
                    <p className="catalog-card-description">
                      {product.description}
                    </p>

                    <div className="catalog-card-price">
                      <span>Precio de referencia</span>
                      <strong>{currencyFormatter.format(product.price)}</strong>
                    </div>

                    {whatsappUrl ? (
                      <a
                        className="catalog-whatsapp-button"
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="pi pi-whatsapp" aria-hidden="true" />
                        Preguntar por esta pieza
                      </a>
                    ) : (
                      <button
                        className="catalog-whatsapp-button"
                        type="button"
                        disabled
                        title="Agrega el WhatsApp del negocio para activar las consultas."
                      >
                        <i className="pi pi-whatsapp" aria-hidden="true" />
                        WhatsApp pendiente
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="catalog-empty">
            <i className="pi pi-search" aria-hidden="true" />
            <h2>No encontramos piezas con esos filtros</h2>
            <p>Prueba otra búsqueda o limpia los filtros para ver todo.</p>
            <button type="button" onClick={clearFilters}>
              Ver todo el catálogo
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
