import { business } from '../../../config/business';

import type { Product } from '../../../types/product';

import {
  getContactLabel,
  getProductWhatsAppUrl,
} from '../productPresentation';

import './product-card.css';

interface ProductContactButtonProps {
  product: Product;
}

export default function ProductContactButton({
  product,
}: ProductContactButtonProps) {

  const url = getProductWhatsAppUrl(
    business.contact.whatsapp,
    product
  );

  if (!url) {
    return (
      <button
        className="catalog-whatsapp-button"
        type="button"
        disabled
        title="Agrega el WhatsApp del negocio para activar las consultas."
      >
        <i
          className="pi pi-whatsapp"
          aria-hidden="true"
        />

        WhatsApp pendiente
      </button>
    );
  }

  return (
    <a
      className="catalog-whatsapp-button"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <i
        className="pi pi-whatsapp"
        aria-hidden="true"
      />

      {getContactLabel(product)}
    </a>
  );
}