import { Link } from 'react-router';

import combiImage from '../../../assets/icons/Combi.png';
import accessoriesImage from '../../../assets/icons/accesorios.png';
import defensesImage from '../../../assets/icons/Defensa.png';
import golfGtiImage from '../../../assets/icons/Volkswagen-Golf- GTI.png';
import otherProductsImage from '../../../assets/icons/otros-productos.png';
import partsImage from '../../../assets/icons/Refacciones.png';
import rimsImage from '../../../assets/icons/rines.png';
import spoilersImage from '../../../assets/icons/Spoilers.png';
import urbanImage from '../../../assets/icons/Urban.png';
import vochoImage from '../../../assets/icons/Volkswagen-Vocho-Amarillo.png';
import {
  vehicleCategories,
  productCategories,
} from '../../../config/catalog';

const vehicleImages = {
  combis: combiImage,
  urvans: urbanImage,
  vochos: vochoImage,
  otros: golfGtiImage,
} as const;

const productImages = {
  refacciones: partsImage,
  rines: rimsImage,
  spoilers: spoilersImage,
  defensas: defensesImage,
  accesorios: accessoriesImage,
  otros: otherProductsImage,
} as const;

export default function CategoriesSection() {
  return (
    <section className="home-categories">

      <div className="home-section-heading">

        <div>
          <span className="section-eyebrow">
            ENCUENTRA LO QUE TU MÁQUINA NECESITA
          </span>

          <h2>
            Explora por
            <span> vehículo.</span>
          </h2>
        </div>

        <Link
          to="/catalogo"
          className="section-link"
        >
          Ver catálogo
          <i
            className="pi pi-arrow-right"
            aria-hidden="true"
          />
        </Link>

      </div>

      <div className="categories-grid vehicle-categories-grid">

        {vehicleCategories.map((category) => (
          <Link
            key={category.id}
            to={`/catalogo?vehiculo=${category.id}`}
            className={
              `category-card category-card--${category.theme}`
            }
          >

            <div className="category-card-top">

              <span className="category-number">
                / {category.number}
              </span>

              <i
                className="pi pi-arrow-up-right"
                aria-hidden="true"
              />

            </div>

            <div className="category-icon">
              <img
                src={vehicleImages[category.id]}
                alt={category.name}
                className="category-vehicle-image"
              />
            </div>

            <div className="category-card-content">

              <span className="category-brand">
                {category.brand}
              </span>

              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <span className="category-action">
                Explorar productos
              </span>

            </div>

          </Link>
        ))}

      </div>

      {/* Categorías por producto */}

      <div className="product-categories">

        <div className="home-section-heading">

          <div>
            <span className="section-eyebrow">
              EQUIPA TU MÁQUINA
            </span>

            <h2>
              Explora por
              <span> producto.</span>
            </h2>
          </div>

        </div>

        <div className="product-categories-grid">

          {productCategories.map((category) => (
            <Link
              key={category.id}
              to={`/catalogo?categoria=${category.id}`}
              className="product-category-card"
            >

              <img
                src={productImages[category.id]}
                alt=""
                aria-hidden="true"
                className="product-category-image"
              />

              <span>{category.name}</span>

              <i
                className="pi pi-arrow-up-right"
                aria-hidden="true"
              />

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}
