import { useState } from 'react';
import { Tag } from 'primereact/tag';

import { productLabels } from '../../../services/product.service';
import type { Product } from '../../../types/product';

import { getProductPrice } from '../productPresentation';

import ProductContactButton from './ProductContactButton';
import ProductDetailDialog from './ProductDetailDialog';

import './product-card.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {

  // Estado del panel de detalles
  const [detailsVisible, setDetailsVisible] = useState(false);

  const image = product.images[0];
  const available = product.stock > 0;
  const price = getProductPrice(product);

  return (
    <article className="catalog-card">

      {/* IMAGEN DEL PRODUCTO */}

      <div className="catalog-card-image">

        {image ? (
          <img
            src={image.url}
            alt={image.alt}
            loading="lazy"
          />
        ) : (
          <div className="catalog-card-placeholder">
            <i
              className="pi pi-image"
              aria-hidden="true"
            />

            <span>Sin fotografía</span>
          </div>
        )}

        <span className="catalog-card-category">
          {productLabels.category(product.category)}
        </span>

      </div>

      {/* INFORMACIÓN DEL PRODUCTO */}

      <div className="catalog-card-body">

        <p className="catalog-card-vehicle">

          <i
            className="pi pi-car"
            aria-hidden="true"
          />

          Compatible con:{' '}
          {product.vehicles
            .map(productLabels.vehicle)
            .join(', ')}

        </p>

        {/* DISPONIBILIDAD */}

        <Tag
          className="catalog-card-stock"
          value={available ? 'Disponible' : 'Agotado'}
          severity={available ? 'success' : 'danger'}
        />

        {/* NOMBRE Y DESCRIPCIÓN */}

        <h2>{product.name}</h2>

        <p className="catalog-card-description">
          {product.description}
        </p>

        {/* PRECIO */}

        <div className="catalog-card-price">

          <span>{price.label}</span>

          <strong>{price.value}</strong>

        </div>

        {/* ACCIONES DEL PRODUCTO */}

        <div className="catalog-card-actions">

          <button
            type="button"
            className="catalog-detail-button"
            aria-haspopup="dialog"
            aria-label={`Ver detalles de ${product.name}`}
            onClick={() => setDetailsVisible(true)}
          >
            Ver detalles

            <i
              className="pi pi-eye"
              aria-hidden="true"
            />

          </button>

          <ProductContactButton product={product} />

        </div>

      </div>

      {/* PANEL DE DETALLES */}

      <ProductDetailDialog
        product={product}
        visible={detailsVisible}
        onHide={() => setDetailsVisible(false)}
      />

    </article>
  );
}