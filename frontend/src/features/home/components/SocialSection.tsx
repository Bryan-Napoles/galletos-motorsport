import SocialLinks from '../../../components/common/SocialLinks';

export default function SocialSection() {
  return (
    <section className="home-social">

      <div className="home-social-container">

        <div className="home-social-content">

          <span className="section-eyebrow">
            SÉ PARTE DE LA COMUNIDAD
          </span>

          <h2>
            El estilo también
            <span> se comparte.</span>
          </h2>

          <p>
            Síguenos en nuestras redes sociales
            y descubre nuestras novedades, piezas,
            proyectos y contenido automotriz.
          </p>

          <SocialLinks />

        </div>

        <div className="home-social-visual">

          <span className="social-hashtag">
            #GALLETO'S
          </span>

          <strong>MOTORSPORT</strong>

          <span className="social-signature">
            NACIDOS PARA RODAR
          </span>

        </div>

      </div>

    </section>
  );
}
