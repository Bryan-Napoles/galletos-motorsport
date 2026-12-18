import { Routes, Route } from 'react-router';

// Control de transiciones y scroll
import RouteEffects from './RouteEffects';

// Layouts
import PublicLayout from '../../layouts/PublicLayout';
import AdminLayout from '../../layouts/AdminLayout';

// Vistas públicas
import HomePage from '../../features/home/HomePage';
import CatalogPage from '../../features/catalog/CatalogPage';

// Vistas administrativas
import DashboardPage from '../../features/dashboard/DashboardPage';
import InventoryPage from '../../features/inventory/InventoryPage';
import ProductFormPage from '../../features/products/ProductFormPage';

// Componentes comunes
import PlaceholderPage from '../../components/common/PlaceholderPage';

export default function AppRouter() {
  return (
    <Routes>

      {/* =====================================
          RUTAS PÚBLICAS
      ===================================== */}

      <Route
        element={
          <>
            <RouteEffects />
            <PublicLayout />
          </>
        }
      >

        <Route index element={<HomePage />} />

        <Route
          path="catalogo"
          element={<CatalogPage />}
        />

        <Route
          path="producto/:slug"
          element={
            <PlaceholderPage
              title="Detalle del producto"
              description="Información y disponibilidad del producto."
            />
          }
        />

        <Route
          path="nosotros"
          element={
            <PlaceholderPage
              title="Nosotros"
              description="Conoce la historia de Galleto's Motorsport."
            />
          }
        />

        <Route
          path="contacto"
          element={
            <PlaceholderPage
              title="Contacto"
              description="Ponte en contacto con nosotros."
            />
          }
        />

        <Route
          path="*"
          element={
            <PlaceholderPage
              title="404 - Página no encontrada"
              description="La página que buscas no está disponible."
            />
          }
        />

      </Route>

      {/* =====================================
          INICIO DE SESIÓN
      ===================================== */}

      <Route
        path="/admin/login"
        element={
          <PlaceholderPage
            title="Iniciar sesión"
            description="Acceso al panel administrativo."
          />
        }
      />

      {/* =====================================
          RUTAS ADMINISTRATIVAS
      ===================================== */}

      <Route path="/admin" element={<AdminLayout />}>

        {/* Dashboard */}

        <Route
          index
          element={<DashboardPage />}
        />

        {/* Gestión de productos */}

        <Route
          path="productos"
          element={
            <InventoryPage
              key="productos"
              mode="products"
            />
          }
        />

        {/* Registro de productos */}

        <Route
          path="productos/nuevo"
          element={<ProductFormPage />}
        />

        {/* Edición de productos */}

        <Route
          path="productos/:id/editar"
          element={<ProductFormPage />}
        />

        {/* Control de inventario */}

        <Route
          path="inventario"
          element={
            <InventoryPage
              key="inventario"
              mode="inventory"
            />
          }
        />

        {/* Categorías */}

        <Route
          path="categorias"
          element={
            <PlaceholderPage
              title="Categorías"
              description="Organiza tus productos."
            />
          }
        />

        {/* Promociones */}

        <Route
          path="promociones"
          element={
            <PlaceholderPage
              title="Promociones"
              description="Gestiona las ofertas del sitio web."
            />
          }
        />

        {/* Configuración */}

        <Route
          path="configuracion"
          element={
            <PlaceholderPage
              title="Configuración"
              description="Administra los datos del negocio."
            />
          }
        />

        {/* Vista administrativa no encontrada */}

        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Página no encontrada"
              description="Esta sección administrativa no existe."
            />
          }
        />

      </Route>

    </Routes>
  );
}