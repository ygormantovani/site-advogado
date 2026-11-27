import { useEffect, useState } from 'react';
import { site } from '../data/site.js';
import { linkProps } from '../lib/helpers.js';

const links = [['#areas', 'Áreas de atuação'], ['#sobre', 'Sobre'], ['#contato', 'Contato']];

export default function Header({ cta }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header">
      <div className="wrap header__bar">
        <a className="brand" href="#inicio" onClick={close}>{site.nome}</a>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="sr">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className="menu-btn__icon" aria-hidden="true" />
        </button>
        <nav id="menu" className={`nav${open ? ' open' : ''}`} aria-label="Principal">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>{label}</a>
          ))}
          <a className="btn btn--sm" href={cta} onClick={close} {...linkProps(cta)}>Entrar em contato</a>
        </nav>
      </div>
    </header>
  );
}
