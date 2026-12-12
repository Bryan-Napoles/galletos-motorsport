import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Button } from 'primereact/button';

import BrandIdentity from './BrandIdentity';

const navigation = [
  { label: 'Inicio', path: '/' },
  { label: 'Catálogo', path: '/catalogo' },
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Contacto', path: '/contacto' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        <BrandIdentity
          variant="navbar"
          onClick={() => setMenuOpen(false)}
        />

        <Button
          icon={menuOpen ? 'pi pi-times' : 'pi pi-bars'}
          className="navbar-toggle"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          text
        />

        <nav
          id="main-navigation"
          aria-label="Navegación principal"
          className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/catalogo"
            className="navbar-cta"
            onClick={() => setMenuOpen(false)}
          >
            <i
              className="pi pi-search"
              aria-hidden="true"
            />
            Explorar productos
          </Link>
        </nav>

      </div>
    </header>
  );
}
