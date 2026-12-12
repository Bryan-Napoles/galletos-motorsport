import { Routes, Route } from 'react-router';

import PublicLayout from '../../layouts/PublicLayout';
import AdminLayout from '../../layouts/AdminLayout';

import HomePage from '../../features/home/HomePage';
import PlaceholderPage from '../../components/common/PlaceholderPage';

export default function AppRouter() {
  return (
    <Routes>

      {/* Rutas públicas */}

      <Route element={<PublicLayout />}>

        <Route index element={<HomePage />} />

        <Route
          path="catalogo"
          element={
            <PlaceholderPage
              title="Catálogo"
              description="Explora nuestra mercancía y piezas automotrices."
            />
          }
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

      {/* Inicio de sesión */}

      <Route
        path="/admin/login"
        element={
          <PlaceholderPage
            title="Iniciar sesión"
            description="Acceso al panel administrativo."
          />
        }
      />

      {/* Rutas administrativas */}

      <Route path="/admin" element={<AdminLayout />}>

        <Route
          index
          element={
            <PlaceholderPage
              title="Dashboard"
              description="Resumen general del negocio."
            />
          }
        />

        <Route
          path="productos"
          element={
            <PlaceholderPage
              title="Productos"
              description="Administra el catálogo de mercancía."
            />
          }
        />

        <Route
          path="productos/nuevo"
          element={
            <PlaceholderPage
              title="Nuevo producto"
              description="Registra nueva mercancía."
            />
          }
        />

        <Route
          path="productos/:id/editar"
          element={
            <PlaceholderPage
              title="Editar producto"
              description="Actualiza la información del producto."
            />
          }
        />

        <Route
          path="inventario"
          element={
            <PlaceholderPage
              title="Inventario"
              description="Controla las existencias de tus productos."
            />
          }
        />

        <Route
          path="categorias"
          element={
            <PlaceholderPage
              title="Categorías"
              description="Organiza tus productos."
            />
          }
        />

        <Route
          path="promociones"
          element={
            <PlaceholderPage
              title="Promociones"
              description="Gestiona las ofertas del sitio web."
            />
          }
        />

        <Route
          path="configuracion"
          element={
            <PlaceholderPage
              title="Configuración"
              description="Administra los datos del negocio."
            />
          }
        />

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
