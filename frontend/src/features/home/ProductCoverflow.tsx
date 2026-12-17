import { useRef, useState } from 'react';
import type { CSSProperties, TouchEvent } from 'react';

import type { Product } from '../../types/product';

import ProductCard from '../products/components/ProductCard';

interface ProductCoverflowProps {
  products: Product[];
  label: string;
}

export default function ProductCoverflow({
  products,
  label,
}: ProductCoverflowProps) {

  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const lastSwipe = useRef(0);

  const total = products.length;

  if (total === 0) {
    return null;
  }

  const currentIndex = Math.min(activeIndex, total - 1);

  // Navegación circular
const navigate = (direction: number) => {
  setActiveIndex(
    (previous) => (previous + direction + total) % total
  );
};

  // Posición relativa de cada tarjeta
  const getOffset = (index: number) => {
  return index - currentIndex;
};

  // Inicio del gesto táctil
  const handleTouchStart = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (
      !event.currentTarget.contains(event.target as Node)
    ) {
      return;
    }

    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  // Final del gesto táctil
  const handleTouchEnd = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    const start = touchStart.current;

    touchStart.current = null;

    if (
      !start ||
      total <= 1 ||
      !event.currentTarget.contains(event.target as Node)
    ) {
      return;
    }

    const touch = event.changedTouches[0];

    if (!touch) return;

    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;

    if (
      Math.abs(distanceX) < 45 ||
      Math.abs(distanceX) <= Math.abs(distanceY)
    ) {
      return;
    }

    lastSwipe.current = Date.now();

    navigate(distanceX > 0 ? 1 : -1);
  };

  return (
    <div
      className="home-coverflow"
      role="group"
      aria-roledescription="carrusel"
      aria-label={label}
    >

      {/* ESCENARIO DEL CARRUSEL */}

      <div
        className="home-coverflow-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onClickCapture={(event) => {
          if (
            event.currentTarget.contains(
              event.target as Node
            ) &&
            Date.now() - lastSwipe.current < 350
          ) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >

        {products.map((product, index) => {

          const offset = getOffset(index);
          const depth = Math.abs(offset);
          const selected = offset === 0;

          const style = {
            '--slide-offset': Math.max(
              -3,
              Math.min(3, offset)
            ),
            '--slide-scale': Math.max(
              0.6,
              1 - depth * 0.14
            ),
            '--slide-opacity':
              depth === 0
                ? 1
                : depth === 1
                  ? 0.8
                  : depth === 2
                    ? 0.45
                    : 0,
            zIndex: 10 - Math.min(depth, 9),
          } as CSSProperties;

          return (
            <div
              key={product.id}
              className={`home-coverflow-slide ${
                selected ? 'is-active' : ''
              }`}
              style={style}
              aria-hidden={depth > 2}
            >

              {/* TARJETA ORIGINAL */}

              <div
                className="home-coverflow-card"
                inert={!selected}
                aria-hidden={!selected}
              >
                <ProductCard product={product} />
              </div>

              {/* SELECCIONAR TARJETA LATERAL */}

              {!selected && depth <= 2 && (
                <button
                  type="button"
                  className="home-coverflow-select"
                  aria-label={`Seleccionar ${product.name}`}
                  tabIndex={-1}
                  onClick={() => setActiveIndex(index)}
                />
              )}

            </div>
          );
        })}

      </div>

      {/* CONTROLES DEL CARRUSEL */}

      {total > 1 && (
        <div className="home-coverflow-controls">

          <button
            type="button"
            className="home-coverflow-arrow home-coverflow-prev"
            aria-label="Producto anterior"
            onClick={() => navigate(-1)}
          >
            <i
              className="pi pi-chevron-left"
              aria-hidden="true"
            />
          </button>

          {/* INDICADORES */}

          <div className="home-coverflow-dots">

            {products.map((product, index) => (
              <button
                key={product.id}
                type="button"
                className={`home-coverflow-dot ${
                  currentIndex === index ? 'active' : ''
                }`}
                aria-label={`Mostrar ${product.name}`}
                aria-current={currentIndex === index}
                onClick={() => setActiveIndex(index)}
              />
            ))}

          </div>

          <button
            type="button"
            className="home-coverflow-arrow home-coverflow-next"
            aria-label="Producto siguiente"
            onClick={() => navigate(1)}
          >
            <i
              className="pi pi-chevron-right"
              aria-hidden="true"
            />
          </button>

        </div>
      )}

      <div
        className="home-coverflow-counter"
        aria-live="polite"
      >
        {currentIndex + 1} / {total}
      </div>

    </div>
  );
}