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
    <div className="brand-strip" aria-label="Categorías destacadas">

      <div className="brand-strip-content">

        <div className="brand-strip-track">
          {[0, 1].map((group) => (
            <div
              className="brand-strip-group"
              key={group}
              aria-hidden={group === 1}
            >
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
          ))}
        </div>

      </div>

    </div>
  );
}
