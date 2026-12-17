import { useRef, useState } from 'react';
import type { TouchEvent } from 'react';

import { Galleria } from 'primereact/galleria';

import type { ProductImage } from '../../../types/product';

interface ProductGalleryProps {
  images: ProductImage[];
  expanded: boolean;
  onToggleExpanded: () => void;
}

export default function ProductGallery({
  images,
  expanded,
  onToggleExpanded,
}: ProductGalleryProps) {

  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const multipleImages = images.length > 1;

  // Navegación táctil
  const handleTouchStart = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    const start = touchStart.current;

    touchStart.current = null;

    if (!start || !multipleImages) return;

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

    if (distanceX < 0) {
      setActiveIndex(
        (previous) => (previous + 1) % images.length
      );
    } else {
      setActiveIndex(
        (previous) =>
          (previous - 1 + images.length) % images.length
      );
    }
  };

  // Imagen principal
  const itemTemplate = (image: ProductImage) => (
    <div
      className="product-gallery-main"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <img
        src={image.url}
        alt={image.alt}
        draggable={false}
      />
    </div>
  );

  // Miniaturas
  const thumbnailTemplate = (image: ProductImage) => (
    <img
      className="product-gallery-thumbnail"
      src={image.url}
      alt={image.alt}
      loading="lazy"
    />
  );

  // Producto sin imágenes
  if (images.length === 0) {
    return (
      <div className="detail-dialog-image">
        <div className="detail-dialog-placeholder">
          <i
            className="pi pi-image"
            aria-hidden="true"
          />

          <span>Sin fotografía disponible</span>
        </div>
      </div>
    );
  }

  return (
    <div className="product-gallery">

      <Galleria
        value={images}
        activeIndex={Math.min(
          activeIndex,
          images.length - 1
        )}
        onItemChange={(event) =>
          setActiveIndex(event.index)
        }
        item={itemTemplate}
        thumbnail={thumbnailTemplate}
        numVisible={Math.min(4, images.length)}
        circular={multipleImages}
        showItemNavigators={multipleImages}
        showThumbnails={multipleImages}
        showThumbnailNavigators={images.length > 4}
        autoPlay={false}
        pt={{
          previousItemButton: {
            'aria-label': 'Fotografía anterior',
          },
          nextItemButton: {
            'aria-label': 'Fotografía siguiente',
          },
        }}
      />

      {/* CONTADOR DE FOTOGRAFÍAS */}

      <div
        className="product-gallery-counter"
        aria-live="polite"
      >
        {Math.min(activeIndex + 1, images.length)}
        {' / '}
        {images.length}
      </div>

      {/* AMPLIAR GALERÍA */}

      <button
        type="button"
        className="product-gallery-expand"
        onClick={onToggleExpanded}
      >
        <i
          className={
            expanded
              ? 'pi pi-window-minimize'
              : 'pi pi-expand'
          }
          aria-hidden="true"
        />

        {expanded
          ? 'Volver a detalles'
          : 'Ampliar fotografías'}
      </button>

    </div>
  );
}