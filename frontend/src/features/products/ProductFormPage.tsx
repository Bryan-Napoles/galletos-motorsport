import { useState } from 'react';
import type { FormEvent } from 'react';

import { Link, useNavigate, useParams } from 'react-router';

import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { Checkbox } from 'primereact/checkbox';

import { inventoryService } from '../../services/inventory.service';

import {
  productCategories,
  vehicleCategories,
} from '../../config/catalog';

import type {
  Product,
  ProductDraft,
  ProductCategory,
  ProductCondition,
  ProductPrice,
  VehicleCategory,
} from '../../types/product';

import './product-form.css';

/* =====================================
   OPCIONES DEL FORMULARIO
===================================== */

const categoryOptions = productCategories.map(
  (category) => ({
    label: category.name,
    value: category.id,
  })
);

const vehicleOptions = vehicleCategories.map(
  (vehicle) => ({
    label: vehicle.name,
    value: vehicle.id,
  })
);

const conditionOptions = [
  { label: 'Nuevo', value: 'new' },
  { label: 'Usado', value: 'used' },
  { label: 'Reacondicionado', value: 'refurbished' },
];

const priceOptions = [
  {
    label: 'Mostrar precio',
    value: 'public',
  },
  {
    label: 'Solicitar cotización',
    value: 'quote',
  },
];

/* =====================================
   MODELO DEL FORMULARIO
===================================== */

interface FormValues {
  name: string;
  brand: string;
  description: string;
  category: ProductCategory | null;
  vehicles: VehicleCategory[];
  condition: ProductCondition;
  stock: number | null;
  priceMode: ProductPrice['mode'];
  amount: number | null;
  published: boolean;
  featured: boolean;
}

function getInitialValues(
  product?: Product
): FormValues {
  return {
    name: product?.name ?? '',
    brand: product?.brand ?? '',
    description: product?.description ?? '',
    category: product?.category ?? null,
    vehicles: product?.vehicles ?? [],
    condition: product?.condition ?? 'new',
    stock: product?.stock ?? 0,
    priceMode: product?.price.mode ?? 'quote',
    amount:
      product?.price.mode === 'public'
        ? product.price.amount
        : null,
    published: product?.published ?? false,
    featured: product?.featured ?? false,
  };
}

/* =====================================
   FORMULARIO REUTILIZABLE
===================================== */

interface ProductEditorProps {
  product?: Product;
}

function ProductEditor({
  product,
}: ProductEditorProps) {

  const navigate = useNavigate();

  const [form, setForm] = useState(
    () => getInitialValues(product)
  );

  const [error, setError] = useState('');

  function updateField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  /* GUARDAR PRODUCTO */

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError('');

    try {

      if (!form.category) {
        throw new Error('Selecciona una categoría.');
      }

      if (form.stock === null) {
        throw new Error('Ingresa las existencias.');
      }

      if (
        form.priceMode === 'public' &&
        form.amount === null
      ) {
        throw new Error('Ingresa el precio.');
      }

      const price: ProductPrice =
        form.priceMode === 'public'
          ? {
              mode: 'public',
              amount: form.amount ?? 0,
            }
          : {
              mode: 'quote',
            };

      const draft: ProductDraft = {
        name: form.name,

        // Conservamos el SKU al editar.
        // El repositorio genera el SKU al registrar.
        sku: product?.sku ?? '',

        brand: form.brand,
        description: form.description,
        category: form.category,
        vehicles: form.vehicles,
        condition: form.condition,
        stock: form.stock,
        price,
        published: form.published,
        featured: form.featured,

        // Conservamos las imágenes al editar.
        images: product?.images ?? [],
      };

      if (product) {
        inventoryService.update(product.id, draft);
      } else {
        inventoryService.create(draft);
      }

      navigate('/admin/productos');

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No fue posible guardar el producto.'
      );
    }
  };

  return (
    <div className="product-form-page">

      {/* ENCABEZADO */}

      <div className="product-form-header">

        <Link
          to="/admin/productos"
          className="product-form-back"
        >
          <i
            className="pi pi-arrow-left"
            aria-hidden="true"
          />

          Regresar a productos
        </Link>

        <h1>
          {product
            ? 'Editar producto'
            : 'Nuevo producto'}
        </h1>

        <p>
          {product
            ? 'Actualiza la información de la pieza.'
            : 'Registra nueva mercancía en el inventario.'}
        </p>

      </div>

      <form
        className="product-editor"
        onSubmit={handleSubmit}
      >

        {/* INFORMACIÓN GENERAL */}

        <section className="product-form-panel">

          <h2>Información general</h2>

          <div className="product-form-grid">

            {/* NOMBRE DEL PRODUCTO */}

            <div className="product-form-field full-width">

              <label htmlFor="product-name">
                Nombre del producto *
              </label>

              <InputText
                id="product-name"
                value={form.name}
                placeholder="Ej. Rines deportivos"
                onChange={(event) =>
                  updateField(
                    'name',
                    event.target.value
                  )
                }
              />

            </div>

            {/* SKU AUTOMÁTICO */}

            <div className="product-form-field">

              <label htmlFor="product-sku">
                SKU

                <span className="product-sku-label">
                  Automático
                </span>
              </label>

              <div className="product-sku-wrapper">

                <i
                  className="pi pi-barcode"
                  aria-hidden="true"
                />

                <InputText
                  id="product-sku"
                  value={product?.sku ?? ''}
                  placeholder="Se generará al guardar"
                  readOnly
                  className="product-sku-input"
                />

                <i
                  className="pi pi-lock"
                  aria-hidden="true"
                />

              </div>

            </div>

            {/* MARCA */}

            <div className="product-form-field">

              <label htmlFor="product-brand">
                Marca
              </label>

              <InputText
                id="product-brand"
                value={form.brand}
                onChange={(event) =>
                  updateField(
                    'brand',
                    event.target.value
                  )
                }
              />

            </div>

            {/* CATEGORÍA */}

            <div className="product-form-field">

              <label htmlFor="product-category">
                Categoría *
              </label>

              <Dropdown
                inputId="product-category"
                value={form.category}
                options={categoryOptions}
                placeholder="Seleccionar categoría"
                panelClassName="gm-product-dropdown-panel"
                onChange={(event) =>
                  updateField(
                    'category',
                    event.value
                  )
                }
              />

            </div>

            {/* CONDICIÓN */}

            <div className="product-form-field">

              <label htmlFor="product-condition">
                Condición
              </label>

              <Dropdown
                inputId="product-condition"
                value={form.condition}
                options={conditionOptions}
                panelClassName="gm-product-dropdown-panel"
                onChange={(event) =>
                  updateField(
                    'condition',
                    event.value
                  )
                }
              />

            </div>

            {/* VEHÍCULOS COMPATIBLES */}

            <div className="product-form-field full-width">

              <label htmlFor="product-vehicles">
                Vehículos compatibles *
              </label>

              <MultiSelect
                inputId="product-vehicles"
                value={form.vehicles}
                options={vehicleOptions}
                display="chip"
                placeholder="Selecciona los vehículos"
                panelClassName="gm-product-multiselect-panel"
                onChange={(event) =>
                  updateField(
                    'vehicles',
                    event.value
                  )
                }
              />

            </div>

            {/* DESCRIPCIÓN */}

            <div className="product-form-field full-width">

              <label htmlFor="product-description">
                Descripción *
              </label>

              <InputTextarea
                id="product-description"
                value={form.description}
                rows={5}
                autoResize
                placeholder="Describe la pieza y sus características..."
                onChange={(event) =>
                  updateField(
                    'description',
                    event.target.value
                  )
                }
              />

            </div>

          </div>

        </section>

        {/* PRECIOS Y EXISTENCIAS */}

        <section className="product-form-panel">

          <h2>Precios y existencias</h2>

          <div className="product-form-grid">

            {/* MODALIDAD DE PRECIO */}

            <div className="product-form-field">

              <label htmlFor="product-price-mode">
                Modalidad de precio
              </label>

              <Dropdown
                inputId="product-price-mode"
                value={form.priceMode}
                options={priceOptions}
                panelClassName="gm-product-dropdown-panel"
                onChange={(event) =>
                  updateField(
                    'priceMode',
                    event.value
                  )
                }
              />

            </div>

            {/* EXISTENCIAS */}

            <div className="product-form-field">

              <label htmlFor="product-stock">
                Existencias *
              </label>

              <InputNumber
                inputId="product-stock"
                value={form.stock}
                min={0}
                maxFractionDigits={0}
                useGrouping={false}
                showButtons
                onValueChange={(event) =>
                  updateField(
                    'stock',
                    event.value ?? null
                  )
                }
              />

            </div>

            {/* PRECIO PÚBLICO */}

            {form.priceMode === 'public' && (

              <div className="product-form-field">

                <label htmlFor="product-amount">
                  Precio (MXN) *
                </label>

                <InputNumber
                  inputId="product-amount"
                  value={form.amount}
                  mode="currency"
                  currency="MXN"
                  locale="es-MX"
                  min={0}
                  minFractionDigits={2}
                  maxFractionDigits={2}
                  onValueChange={(event) =>
                    updateField(
                      'amount',
                      event.value ?? null
                    )
                  }
                />

              </div>
            )}

          </div>

        </section>

        {/* VISIBILIDAD DEL PRODUCTO */}

        <section className="product-form-panel">

          <h2>Visibilidad del producto</h2>

          {/* PUBLICAR PRODUCTO */}

          <div className="product-form-checkbox">

            <Checkbox
              inputId="product-published"
              checked={form.published}
              onChange={(event) =>
                updateField(
                  'published',
                  event.checked ?? false
                )
              }
            />

            <label htmlFor="product-published">

              <strong>Publicar producto</strong>

              <span>
                Mostrar la pieza en el catálogo público.
              </span>

            </label>

          </div>

          {/* PRODUCTO DESTACADO */}

          <div className="product-form-checkbox">

            <Checkbox
              inputId="product-featured"
              checked={form.featured}
              onChange={(event) =>
                updateField(
                  'featured',
                  event.checked ?? false
                )
              }
            />

            <label htmlFor="product-featured">

              <strong>Producto destacado</strong>

              <span>
                Promocionar la pieza en la página principal
                cuando esté publicada.
              </span>

            </label>

          </div>

        </section>

        {/* MENSAJES DE VALIDACIÓN */}

        {error && (

          <div
            className="product-form-error"
            role="alert"
          >

            <i
              className="pi pi-exclamation-circle"
              aria-hidden="true"
            />

            {error}

          </div>
        )}

        {/* ACCIONES */}

        <div className="product-form-actions">

          <Link
            to="/admin/productos"
            className="product-form-cancel"
          >
            Cancelar
          </Link>

          <button
            type="submit"
            className="product-form-save"
          >

            <i
              className="pi pi-save"
              aria-hidden="true"
            />

            {product
              ? 'Guardar cambios'
              : 'Registrar producto'}

          </button>

        </div>

      </form>

    </div>
  );
}

/* =====================================
   VISTA DE REGISTRO Y EDICIÓN
===================================== */

export default function ProductFormPage() {

  const { id } = useParams<{ id: string }>();

  const product = id
    ? inventoryService.getById(id)
    : undefined;

  if (id && !product) {

    return (
      <div className="product-form-page">

        <h1>Producto no encontrado</h1>

        <p>La pieza solicitada no existe.</p>

        <Link
          to="/admin/productos"
          className="product-form-back"
        >
          Regresar a productos
        </Link>

      </div>
    );
  }

  return (
    <ProductEditor
      key={id ?? 'new'}
      product={product}
    />
  );
}