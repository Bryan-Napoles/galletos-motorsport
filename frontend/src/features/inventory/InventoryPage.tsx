import { useState } from 'react';
import { Link } from 'react-router';

import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Tag } from 'primereact/tag';

import {
  inventoryService,
  LOW_STOCK_LIMIT,
} from '../../services/inventory.service';

import { productLabels } from '../../services/product.service';
import { productCategories } from '../../config/catalog';

import { getProductPrice } from '../products/productPresentation';

import type { Product } from '../../types/product';

import './inventory.css';

interface InventoryPageProps {
  mode: 'products' | 'inventory';
}

/* =====================================
   OPCIONES DE FILTROS
===================================== */

const categoryOptions = [
  {
    label: 'Todas las categorías',
    value: 'all',
  },

  ...productCategories.map((category) => ({
    label: category.name,
    value: category.id,
  })),
];

const stockOptions = [
  { label: 'Todas las existencias', value: 'all' },
  { label: 'Con existencias', value: 'available' },
  { label: 'Stock bajo', value: 'low' },
  { label: 'Agotados', value: 'out' },
];

const statusOptions = [
  { label: 'Todos los estados', value: 'all' },
  { label: 'Publicados', value: 'published' },
  { label: 'Ocultos', value: 'hidden' },
];

// Permite buscar con o sin acentos
function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export default function InventoryPage({
  mode,
}: InventoryPageProps) {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [stock, setStock] = useState('all');
  const [status, setStatus] = useState('all');

  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(5);

  const isInventory = mode === 'inventory';

  const products = inventoryService.list();

  // Aplicar filtros
  const filteredProducts = products.filter((product) => {

    const searchableText = normalizeText(
      [
        product.name,
        product.sku,
        product.brand,
        productLabels.category(product.category),
        ...product.vehicles.map(productLabels.vehicle),
      ].join(' ')
    );

    const matchesSearch = searchableText.includes(
      normalizeText(search)
    );

    const matchesCategory =
      category === 'all' ||
      product.category === category;

    const matchesStock =
      stock === 'all' ||
      (stock === 'available' && product.stock > 0) ||
      (
        stock === 'low' &&
        product.stock > 0 &&
        product.stock <= LOW_STOCK_LIMIT
      ) ||
      (stock === 'out' && product.stock <= 0);

    const matchesStatus =
      status === 'all' ||
      (status === 'published' && product.published) ||
      (status === 'hidden' && !product.published);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStock &&
      matchesStatus
    );
  });

  // Limpiar filtros
  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setStock('all');
    setStatus('all');
    setFirst(0);
  };

  /* =====================================
     PLANTILLAS DE LA TABLA
  ===================================== */

  const productTemplate = (product: Product) => (
    <div className="inventory-product">

      {product.images[0] ? (
        <img
          src={product.images[0].url}
          alt={product.images[0].alt}
        />
      ) : (
        <div className="inventory-no-image">
          <i
            className="pi pi-image"
            aria-hidden="true"
          />
        </div>
      )}

      <div>
        <strong>{product.name}</strong>
        <span>{product.sku}</span>
      </div>

    </div>
  );

  const priceTemplate = (product: Product) => (
    <strong className="inventory-price">
      {getProductPrice(product).value}
    </strong>
  );

  const stockTemplate = (product: Product) => (
    <Tag
      value={`${product.stock} piezas`}
      severity={
        product.stock <= 0
          ? 'danger'
          : product.stock <= LOW_STOCK_LIMIT
            ? 'warning'
            : 'success'
      }
    />
  );

  const statusTemplate = (product: Product) => (
    <Tag
      value={
        product.published ? 'Publicado' : 'Oculto'
      }
      severity={
        product.published ? 'success' : 'secondary'
      }
    />
  );

  const featuredTemplate = (product: Product) => (
    <span className="inventory-featured">
      <i
        className={
          product.featured
            ? 'pi pi-star-fill'
            : 'pi pi-star'
        }
        aria-hidden="true"
      />

      {product.featured ? 'Sí' : 'No'}
    </span>
  );

  const actionsTemplate = (product: Product) => (
    <Link
      to={`/admin/productos/${product.id}/editar`}
      className="inventory-edit-button"
      aria-label={`Editar ${product.name}`}
      title="Editar producto"
    >
      <i
        className="pi pi-pencil"
        aria-hidden="true"
      />
    </Link>
  );

  return (
    <div className="inventory-page">

      {/* ENCABEZADO */}

      <div className="inventory-header">

        <div>

          <h1>
            {isInventory ? 'Inventario' : 'Productos'}
          </h1>

          <p>
            {isInventory
              ? 'Controla las existencias de tu mercancía.'
              : 'Administra los productos de tu catálogo.'}
          </p>

        </div>

        <Link
          to="/admin/productos/nuevo"
          className="inventory-primary-button"
        >
          <i
            className="pi pi-plus"
            aria-hidden="true"
          />

          Nuevo producto
        </Link>

      </div>

      {/* FILTROS */}

      <section className="inventory-filters">

        <div className="inventory-filter">

          <label htmlFor="inventory-search">
            Buscar producto
          </label>

          <InputText
            id="inventory-search"
            value={search}
            placeholder="Nombre, SKU o marca..."
            onChange={(event) => {
              setSearch(event.target.value);
              setFirst(0);
            }}
          />

        </div>

        <div className="inventory-filter">

          <label htmlFor="inventory-category">
            Categoría
          </label>

          <Dropdown
            inputId="inventory-category"
            value={category}
            options={categoryOptions}
            onChange={(event) => {
              setCategory(event.value);
              setFirst(0);
            }}
          />

        </div>

        <div className="inventory-filter">

          <label htmlFor="inventory-stock">
            Existencias
          </label>

          <Dropdown
            inputId="inventory-stock"
            value={stock}
            options={stockOptions}
            onChange={(event) => {
              setStock(event.value);
              setFirst(0);
            }}
          />

        </div>

        <div className="inventory-filter">

          <label htmlFor="inventory-status">
            Publicación
          </label>

          <Dropdown
            inputId="inventory-status"
            value={status}
            options={statusOptions}
            onChange={(event) => {
              setStatus(event.value);
              setFirst(0);
            }}
          />

        </div>

      </section>

      {/* RESULTADOS */}

      <div className="inventory-results">

        <span>
          {filteredProducts.length} de {products.length}
          {' productos'}
        </span>

        <button
          type="button"
          onClick={clearFilters}
        >
          <i
            className="pi pi-filter-slash"
            aria-hidden="true"
          />

          Limpiar filtros
        </button>

      </div>

      {/* TABLA */}

      <section className="inventory-table-panel">

        <DataTable
          value={filteredProducts}
          dataKey="id"
          paginator
          first={first}
          rows={rows}
          rowsPerPageOptions={[5, 10, 20]}
          onPage={(event) => {
            setFirst(event.first);
            setRows(event.rows);
          }}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown CurrentPageReport"
          currentPageReportTemplate="{first} - {last} de {totalRecords}"
          emptyMessage="No se encontraron productos."
          className="inventory-table"
          tableStyle={{
            minWidth: isInventory ? '750px' : '1000px',
          }}
        >

          <Column
            field="name"
            header="Producto"
            body={productTemplate}
            sortable
          />

          <Column
            header="Categoría"
            body={(product: Product) =>
              productLabels.category(product.category)
            }
          />

          {!isInventory && (
            <Column
              header="Precio"
              body={priceTemplate}
            />
          )}

          <Column
            field="stock"
            header="Stock"
            body={stockTemplate}
            sortable
          />

          <Column
            header="Publicación"
            body={statusTemplate}
          />

          {!isInventory && (
            <Column
              header="Destacado"
              body={featuredTemplate}
            />
          )}

          <Column
            header="Acciones"
            body={actionsTemplate}
          />

        </DataTable>

      </section>

    </div>
  );
}