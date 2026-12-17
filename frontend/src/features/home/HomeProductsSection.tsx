import { Link } from 'react-router';

import { productService } from '../../services/product.service';
import type { Product } from '../../types/product';

import ProductCoverflow from './ProductCoverflow';

import './home-products.css';

interface ProductShowcaseProps {
  id: string;
  title: string;
  accent: string;
  products: Product[];
}

function ProductShowcase({
  id,
  title,
  accent,
  products,
}: ProductShowcaseProps) {

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      className="home-product-section"
      aria-labelledby={id}
    >

      {/* ENCABEZADO */}

      <div className="home-product-header">

        <h2 id={id}>
          {title} <span>{accent}</span>
        </h2>

        <Link
          to="/catalogo"
          className="home-product-link"
        >
          Ver catálogo

          <i
            className="pi pi-arrow-right"
            aria-hidden="true"
          />
        </Link>

      </div>

      {/* CARRUSEL COVERFLOW */}

      <ProductCoverflow
        products={products}
        label={`${title} ${accent}`}
      />

    </section>
  );
}

export default function HomeProductsSection() {

  const featuredProducts = productService
    .getFeatured()
    .slice(0, 8);

  const featuredIds = featuredProducts.map(
    (product) => product.id
  );

  const latestProducts = productService.getLatest(
    8,
    featuredIds
  );

  if (
    featuredProducts.length === 0 &&
    latestProducts.length === 0
  ) {
    return null;
  }

  return (
    <div className="home-products">

      <p className="home-products-notice">
        <i
          className="pi pi-info-circle"
          aria-hidden="true"
        />

        Productos de demostración. Precios y
        disponibilidad referenciales.
      </p>

      {/* PRODUCTOS DESTACADOS */}

      <ProductShowcase
        id="productos-destacados"
        title="PRODUCTOS"
        accent="DESTACADOS."
        products={featuredProducts}
      />

      {/* ÚLTIMAS NOVEDADES */}

      <ProductShowcase
        id="ultimas-novedades"
        title="ÚLTIMAS"
        accent="NOVEDADES."
        products={latestProducts}
      />

    </div>
  );
}