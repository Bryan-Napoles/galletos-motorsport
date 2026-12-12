import { Link } from 'react-router';

import logo from '../../../assets/logos/galletos-logo-sin-fondo.svg';
import { business } from '../../../config/business';

export default function HeroSection() {
  return (
    <section className="home-hero">

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-indicator" />
            CULTURA AUTOMOTRIZ · SINCE {business.established}
          </div>

          <h1 className="hero-title">
            Nacidos para rodar,
            <span>hechos para destacar.</span>
          </h1>

          <p className="hero-slogan">
            {business.commercialPhrase}
          </p>

          <p className="hero-description">
            Encuentra refacciones, rines, spoilers,
            defensas y accesorios para Combis,
            Urvans, Vochos y más.
            Dale a tu máquina un estilo propio.
          </p>

          <div className="hero-actions">

            <Link
              to="/catalogo"
              className="hero-button hero-button-primary"
            >
              Explorar catálogo
              <i
                className="pi pi-arrow-up-right"
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/contacto"
              className="hero-button hero-button-secondary"
            >
              <i
                className="pi pi-comments"
                aria-hidden="true"
              />
              Contáctanos
            </Link>

          </div>

          <div className="hero-signature">
            <span>GALLETO'S</span>
            <span>MOTORSPORT / {business.established}</span>
          </div>

        </div>

        <div className="hero-visual">

          <span className="hero-visual-label">
            EST. {business.established}
          </span>

          <img
            src={logo}
            alt={`Logotipo oficial de ${business.name}`}
            className="hero-logo"
            fetchPriority="high"
          />

          <span className="hero-visual-caption">
            IDENTIDAD SOBRE RUEDAS
          </span>

        </div>

      </div>

    </section>
  );
}
