import { site } from '../data/site.js';
import { linkProps } from '../lib/helpers.js';

export default function Footer({ contacts }) {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <div>
          <p><strong>{site.nome}</strong></p>
          <p>{site.oab}, {site.cidade}</p>
        </div>
        {contacts.length > 0 && (
          <ul className="footer__links">
            {contacts.map((c) => (
              <li key={c.id}><a href={c.href} {...linkProps(c.href)}>{c.label}</a></li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
