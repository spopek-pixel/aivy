import { footer } from '../data/content';
import { InstagramIcon, LinkedInIcon, XIcon } from './Icons';
import './Footer.css';

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: LinkedInIcon },
  { label: 'X', href: 'https://x.com', Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo">
            <span aria-hidden="true" />
            {footer.logo}
          </a>
          <p className="text-gray">{footer.tagline}</p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {footer.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer noopener" aria-label={label}>
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <p className="text-gray">{footer.note}</p>
        <p className="text-gray">&copy; {new Date().getFullYear()} AIVY</p>
      </div>
    </footer>
  );
}
