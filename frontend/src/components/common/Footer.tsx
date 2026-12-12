import { Link } from 'react-router';

import BrandIdentity from './BrandIdentity';
import SocialLinks from './SocialLinks';

import { business } from '../../config/business';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <BrandIdentity variant="footer" />

          <p className="footer-slogan">
            Nacidos para rodar,
            <br />
            <strong>hechos para destacar.</strong>
          </p>

          <SocialLinks />

        </div>

        <div className="footer-column">

          <h4>EXPLORA</h4>

          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contacto">Contacto</Link>

        </div>

        <div className="footer-column">

          <h4>ATENCIÓN AL CLIENTE</h4>

          <div className="footer-info-item">
            <i className="pi pi-clock" aria-hidden="true" />

            <div>
              <strong>Horarios de atención</strong>
              <p>{business.businessHours.display}</p>
            </div>
          </div>

          <div className="footer-info-item">
            <i className="pi pi-truck" aria-hidden="true" />

            <div>
              <strong>Envíos</strong>
              <p>{business.shipping.description}</p>
            </div>
          </div>

          <Link
            to="/admin/login"
            className="footer-admin-link"
          >
            <i className="pi pi-lock" aria-hidden="true" />
            Acceso administrativo
          </Link>

        </div>

      </div>

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} {business.name}.
          Todos los derechos reservados.
        </span>

        <span className="footer-signature">
          DESDE {business.established}
        </span>

      </div>

    </footer>
  );
}
