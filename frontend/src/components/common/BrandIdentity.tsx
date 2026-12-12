import { Link } from 'react-router';
import logo from '../../assets/logos/galletos-logo.svg';

interface BrandIdentityProps {
  variant?: 'navbar' | 'footer';
  onClick?: () => void;
}

export default function BrandIdentity({
  variant = 'navbar',
  onClick,
}: BrandIdentityProps) {
  return (
    <Link
      to="/"
      className={`brand-identity brand-identity--${variant}`}
      onClick={onClick}
    >
      <div className="brand-insignia">
        <img
          src={logo}
          alt=""
          className="brand-identity-logo"
        />
      </div>

      <div className="brand-identity-text">

        <strong className="brand-identity-name">
          GALLETO'S
        </strong>

        <span className="brand-identity-category">
          MOTORSPORT
        </span>

        <div className="brand-identity-est">
          <span className="brand-identity-line" />
          <span>SINCE 2006</span>
          <span className="brand-identity-line" />
        </div>

      </div>
    </Link>
  );
}
