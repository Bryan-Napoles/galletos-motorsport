import { Link, NavLink, Outlet } from 'react-router';

const adminNavigation = [
  {
    label: 'Dashboard',
    path: '/admin',
    icon: 'pi pi-th-large',
  },
  {
    label: 'Productos',
    path: '/admin/productos',
    icon: 'pi pi-box',
  },
  {
    label: 'Inventario',
    path: '/admin/inventario',
    icon: 'pi pi-list',
  },
  {
    label: 'Categorías',
    path: '/admin/categorias',
    icon: 'pi pi-tags',
  },
  {
    label: 'Promociones',
    path: '/admin/promociones',
    icon: 'pi pi-megaphone',
  },
  {
    label: 'Configuración',
    path: '/admin/configuracion',
    icon: 'pi pi-cog',
  },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">

        <h2>GALLETO'S</h2>
        <p>Panel administrativo</p>

        <nav aria-label="Administración">
          {adminNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className="admin-link"
            >
              <i className={item.icon} aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="admin-link">
          <i className="pi pi-external-link" aria-hidden="true" />
          Ver sitio web
        </Link>

      </aside>

      <main className="admin-content">
        <Outlet />
      </main>

    </div>
  );
}
