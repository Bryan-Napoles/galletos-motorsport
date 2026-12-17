import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';

import type { Product } from '../../../types/product';
import { productLabels } from '../../../services/product.service';
import { business } from '../../../config/business';

import {
  getProductPrice,
  productConditionLabels,
} from '../productPresentation';

import ProductGallery from './ProductGallery';
import ProductContactButton from './ProductContactButton';

import './product-detail-dialog.css';

interface ProductDetailDialogProps {
  product: Product;
  visible: boolean;
  onHide: () => void;
}

export default function ProductDetailDialog({
  product,
  visible,
  onHide,
}: ProductDetailDialogProps) {

  // Estado de la galería ampliada
  const [galleryExpanded, setGalleryExpanded] =
    useState(false);

  const available = product.stock > 0;
  const price = getProductPrice(product);

  return (
    <Dialog
      header={product.name}
      visible={visible}
      onHide={() => {
        if (galleryExpanded) {
          setGalleryExpanded(false);
          return;
        }

        onHide();
      }}
      modal
      dismissableMask
      blockScroll
      draggable={false}
      resizable={false}
      maximized={galleryExpanded}
      onMaximize={(event) =>
        setGalleryExpanded(event.maximized)
      }
      className={`product-detail-dialog ${
        galleryExpanded
          ? 'product-detail-dialog-expanded'
          : ''
      }`}
      style={{
        width: galleryExpanded
          ? '100vw'
          : 'min(960px, calc(100vw - 32px))',
      }}
    >

      <div className="detail-dialog-grid">

        {/* GALERÍA DE IMÁGENES */}

        <div className="detail-dialog-gallery">

          <ProductGallery
            key={product.id}
            images={product.images}
            expanded={galleryExpanded}
            onToggleExpanded={() =>
              setGalleryExpanded((previous) => !previous)
            }
          />

        </div>

        {/* INFORMACIÓN PRINCIPAL */}

        <div className="detail-dialog-information">

          <div className="detail-dialog-labels">

            <span className="detail-dialog-category">
              {productLabels.category(product.category)}
            </span>

            <Tag
              value={available ? 'Disponible' : 'Agotado'}
              severity={available ? 'success' : 'danger'}
            />

          </div>

          {/* DESCRIPCIÓN */}

          <p className="detail-dialog-description">
            {product.description}
          </p>

          {/* PRECIO */}

          <div className="detail-dialog-price">

            <span>{price.label}</span>

            <strong>{price.value}</strong>

          </div>

          {/* COMPATIBILIDAD */}

          <div className="detail-dialog-compatibility">

            <h3>Vehículos compatibles</h3>

            <div className="detail-dialog-vehicles">

              {product.vehicles.map((vehicle) => (
                <span key={vehicle}>

                  <i
                    className="pi pi-car"
                    aria-hidden="true"
                  />

                  {productLabels.vehicle(vehicle)}

                </span>
              ))}

            </div>

            <p>
              Confirma el año y modelo de tu vehículo al
              solicitar información.
            </p>

          </div>

          {/* CONTACTO POR WHATSAPP */}

          <ProductContactButton product={product} />

          {/* INFORMACIÓN DE ENVÍOS */}

          <div className="detail-dialog-shipping">

            <i
              className="pi pi-truck"
              aria-hidden="true"
            />

            {business.shipping.description}

          </div>

        </div>

      </div>

      {/* ESPECIFICACIONES DEL PRODUCTO */}

      <section className="detail-dialog-specifications">

        <h3>Especificaciones del producto</h3>

        <dl className="detail-dialog-specifications-grid">

          <div>
            <dt>SKU</dt>
            <dd>{product.sku}</dd>
          </div>

          <div>
            <dt>Marca</dt>
            <dd>{product.brand}</dd>
          </div>

          <div>
            <dt>Categoría</dt>
            <dd>
              {productLabels.category(product.category)}
            </dd>
          </div>

          <div>
            <dt>Condición</dt>
            <dd>
              {productConditionLabels[product.condition]}
            </dd>
          </div>

        </dl>

      </section>

    </Dialog>
  );
}