import { Link } from 'react-router';

import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';

import { inventoryService } from '../../services/inventory.service';
import { productLabels } from '../../services/product.service';

import type { Product } from '../../types/product';

import './dashboard.css';

export default function DashboardPage() {

  const dashboard = inventoryService.getDashboard();

  const statistics = [
    {
      label: 'Total de productos',
      value: dashboard.totalProducts,
      icon: 'pi pi-box',
      color: 'pink',
    },
    {
      label: 'Con existencias',
      value: dashboard.availableProducts,
      icon: 'pi pi-check-circle',
      color: 'green',
    },
    {
      label: 'Agotados',
      value: dashboard.outOfStockProducts,
      icon: 'pi pi-exclamation-circle',
      color: 'danger',
    },
    {
      label: 'Destacados publicados',
      value: dashboard.featuredProducts,
      icon: 'pi pi-star',
      color: 'yellow',
    },
  ];

  // Plantilla de información del producto
  const productTemplate = (product: Product) => (
    <div className="dashboard-table-product">

      {product.images[0] ? (
        <img
          src={product.images[0].url}
          alt={product.images[0].alt}
        />
      ) : (
        <div className="dashboard-no-image">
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

  // Plantilla de stock
  const stockTemplate = (product: Product) => (
    <Tag
      value={`${product.stock} piezas`}
      severity={
        product.stock <= 0
          ? 'danger'
          : product.stock <= 3
            ? 'warning'
            : 'success'
      }
    />
  );

  // Plantilla de publicación
  const statusTemplate = (product: Product) => (
    <Tag
      value={
        product.published
          ? 'Publicado'
          : 'Oculto'
      }
      severity={
        product.published
          ? 'success'
          : 'secondary'
      }
    />
  );

  return (
    <div className="dashboard-page">

      {/* ENCABEZADO */}

      <div className="dashboard-header">

        <div>

          <h1>Dashboard</h1>

          <p>
            Resumen general de Galleto's Motorsport.
          </p>

        </div>

        <Link
          to="/admin/productos/nuevo"
          className="dashboard-primary-button"
        >
          <i
            className="pi pi-plus"
            aria-hidden="true"
          />

          Nuevo producto
        </Link>

      </div>

      {/* AVISO DE DEMOSTRACIÓN */}

      <p className="dashboard-demo-notice">

        <i
          className="pi pi-info-circle"
          aria-hidden="true"
        />

        Información basada en el inventario
        de demostración.

      </p>

      {/* ESTADÍSTICAS */}

      <div className="dashboard-statistics">

        {statistics.map((statistic) => (

          <article
            key={statistic.label}
            className={`dashboard-stat-card ${statistic.color}`}
          >

            <div className="dashboard-stat-top">

              <div className="dashboard-stat-icon">
                <i
                  className={statistic.icon}
                  aria-hidden="true"
                />
              </div>

              <strong>{statistic.value}</strong>

            </div>

            <span>{statistic.label}</span>

          </article>

        ))}

      </div>

      {/* ALERTAS DE INVENTARIO */}

      <section className="dashboard-panel">

        <div className="dashboard-panel-header">

          <div>
            <h2>Alertas de inventario</h2>

            <p>
              Productos agotados o con pocas existencias.
            </p>
          </div>

          <i
            className="pi pi-exclamation-triangle dashboard-alert-icon"
            aria-hidden="true"
          />

        </div>

        {dashboard.stockAlerts.length > 0 ? (

          <div className="dashboard-alert-list">

            {dashboard.stockAlerts.map((product) => (

              <div
                className="dashboard-alert-item"
                key={product.id}
              >

                <div>

                  <strong>{product.name}</strong>

                  <span>{product.sku}</span>

                </div>

                <Tag
                  value={
                    product.stock <= 0
                      ? 'Agotado'
                      : `${product.stock} piezas`
                  }
                  severity={
                    product.stock <= 0
                      ? 'danger'
                      : 'warning'
                  }
                />

              </div>

            ))}

          </div>

        ) : (

          <div className="dashboard-empty-alerts">
            <i
              className="pi pi-check-circle"
              aria-hidden="true"
            />

            No hay alertas de inventario.
          </div>

        )}

        <Link
          to="/admin/inventario"
          className="dashboard-text-link"
        >
          Revisar inventario

          <i
            className="pi pi-arrow-right"
            aria-hidden="true"
          />
        </Link>

      </section>

      {/* PRODUCTOS RECIENTES */}

      <section className="dashboard-panel">

        <div className="dashboard-panel-header">

          <div>
            <h2>Productos recientes</h2>

            <p>
              Últimos productos registrados.
            </p>
          </div>

          <Link
            to="/admin/productos"
            className="dashboard-text-link"
          >
            Ver todos

            <i
              className="pi pi-arrow-right"
              aria-hidden="true"
            />
          </Link>

        </div>

        <DataTable
          value={dashboard.recentProducts}
          dataKey="id"
          className="dashboard-table"
          emptyMessage="No hay productos registrados."
          tableStyle={{
            minWidth: '650px',
          }}
        >

          <Column
            header="Producto"
            body={productTemplate}
          />

          <Column
            header="Categoría"
            body={(product: Product) =>
              productLabels.category(product.category)
            }
          />

          <Column
            header="Stock"
            body={stockTemplate}
          />

          <Column
            header="Estado"
            body={statusTemplate}
          />

        </DataTable>

      </section>

    </div>
  );
}