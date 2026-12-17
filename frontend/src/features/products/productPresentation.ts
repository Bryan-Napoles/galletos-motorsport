import type { Product } from '../../types/product';

const currencyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function getProductPrice(product: Product) {
  return product.price.mode === 'public'
    ? {
        label: 'Precio de referencia · MXN',
        value: currencyFormatter.format(product.price.amount),
      }
    : {
        label: 'Precio',
        value: 'A cotizar',
      };
}

export function getContactLabel(product: Product) {
  if (product.stock <= 0) {
    return 'Consultar reposición';
  }

  return product.price.mode === 'quote'
    ? 'Solicitar cotización'
    : 'Consultar disponibilidad';
}

export function getProductWhatsAppUrl(
  phone: string,
  product: Product
) {
  const number = phone.replace(/\D/g, '');

  if (!/^[1-9]\d{7,14}$/.test(number)) {
    return undefined;
  }

  const intro =
    `Hola, me interesa ${product.name} ` +
    `(SKU: ${product.sku}).`;

  const price =
    product.price.mode === 'public'
      ? ` Vi un precio de referencia de ${
          getProductPrice(product).value
        } MXN.`
      : '';

  const request =
    product.stock <= 0
      ? ' ¿Me pueden informar cuándo estará disponible y su precio vigente?'
      : product.price.mode === 'quote'
        ? ' ¿Me pueden compartir una cotización y confirmar disponibilidad?'
        : ' ¿Me pueden confirmar disponibilidad y precio vigente?';

  return `https://wa.me/${number}?text=${encodeURIComponent(
    intro + price + request
  )}`;
}

export const productConditionLabels: Record<
  Product['condition'],
  string
> = {
  new: 'Nuevo',
  used: 'Usado',
  refurbished: 'Reacondicionado',
};