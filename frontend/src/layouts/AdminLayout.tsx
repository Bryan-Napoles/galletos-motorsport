import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router';

import './admin-layout.css';

/* =====================================
   OPCIONES DEL MENÚ ADMINISTRATIVO
===================================== */

const adminNavigation = [
  {
    label: 'Dashboard',
    icon: 'pi pi-th-large',
    path: '/admin',
    end: true,
  },
  {
    label: 'Productos',
    icon: 'pi pi-shopping-bag',
    path: '/admin/productos',
  },
  {
    label: 'Inventario',
    icon: 'pi pi-box',
    path: '/admin/inventario',
  },
  {
    label: 'Categorías',
    icon: 'pi pi-list',
    path: '/admin/categorias',
  },
  {
    label: 'Promociones',
    icon: 'pi pi-tag',
    path: '/admin/promociones',
  },
  {
    label: 'Configuración',
    icon: 'pi pi-cog',
    path: '/admin/configuracion',
  },
];

export default function AdminLayout() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="gm-admin">

      {/* ENCABEZADO SUPERIOR */}

      <header className="gm-admin-header">

        <div className="gm-admin-header-title">

          <button
            type="button"
            className="gm-admin-menu-toggle"
            aria-label={
              menuOpen
                ? 'Cerrar menú administrativo'
                : 'Abrir menú administrativo'
            }
            aria-expanded={menuOpen}
            aria-controls="gm-admin-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            <i
              className={
                menuOpen ? 'pi pi-times' : 'pi pi-bars'
              }
              aria-hidden="true"
            />
          </button>

          <span>Panel administrativo</span>

        </div>

        <Link
          to="/"
          className="gm-admin-public-link"
        >
          <i
            className="pi pi-external-link"
            aria-hidden="true"
          />

          Ver sitio web
        </Link>

      </header>

      {/* MENÚ LATERAL */}

      <aside
        id="gm-admin-navigation"
        className={`gm-admin-sidebar ${
          menuOpen ? 'is-open' : ''
        }`}
      >

        {/* IDENTIDAD DE LA MARCA */}

        <Link
          to="/admin"
          className="gm-admin-brand"
          onClick={() => setMenuOpen(false)}
        >
          <strong>Galleto's</strong>
          <span>MOTORSPORT</span>
        </Link>

        {/* NAVEGACIÓN */}

        <nav
          className="gm-admin-nav"
          aria-label="Menú administrativo"
        >

          {adminNavigation.map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `gm-admin-nav-link ${
                  isActive ? 'active' : ''
                }`
              }
              onClick={() => setMenuOpen(false)}
            >

              <i
                className={item.icon}
                aria-hidden="true"
              />

              <span>{item.label}</span>

            </NavLink>

          ))}

        </nav>

        {/* MODO DE DESARROLLO */}

        <div className="gm-admin-sidebar-footer">

          <i
            className="pi pi-code"
            aria-hidden="true"
          />

          Modo de desarrollo

        </div>

      </aside>

      {/* CONTENIDO DE LAS VISTAS */}

      <main className="gm-admin-content">

        <Outlet />

      </main>

    </div>
  );
}