const items = [
  'Refacciones',
  'Rines',
  'Spoilers',
  'Defensas',
  'Accesorios',
  'Estilo automotriz',
];

export default function BrandStrip() {
  return (
    <div className="brand-strip">

      <div className="brand-strip-content">

        {items.map((item) => (
          <div
            className="brand-strip-item"
            key={item}
          >
            <i
              className="pi pi-star-fill"
              aria-hidden="true"
            />

            <span>{item}</span>
          </div>
        ))}

      </div>

    </div>
  );
}
