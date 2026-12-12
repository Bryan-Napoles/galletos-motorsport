import { business } from '../../config/business';
import '../../styles/social.css';

const socialLinks = [
  {
    name: 'Facebook',
    url: business.social.facebook,
    icon: 'pi pi-facebook',
    theme: 'facebook',
  },
  {
    name: 'Instagram',
    url: business.social.instagram,
    icon: 'pi pi-instagram',
    theme: 'instagram',
  },
  {
    name: 'TikTok',
    url: business.social.tiktok,
    icon: 'pi pi-tiktok',
    theme: 'tiktok',
  },
];

export default function SocialLinks() {
  return (
    <div className="social-links">

      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-link social-link--${social.theme}`}
          aria-label={`Visitar ${social.name}`}
          title={social.name}
        >
          <i
            className={social.icon}
            aria-hidden="true"
          />
        </a>
      ))}

    </div>
  );
}
