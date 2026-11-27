import { site } from '../data/site.js';
import { initials, linkProps } from '../lib/helpers.js';
import Portrait from './Portrait.jsx';

export default function Hero({ cta }) {
  return (
    <section id="inicio" className="hero">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="meta reveal"><span>{site.oab}</span><span>{site.cidade}</span></p>
          <h1 className="reveal" style={{ '--d': '80ms' }}>{site.nome}</h1>
          <p className="lead reveal" style={{ '--d': '160ms' }}>{site.frase}</p>
          <div className="actions reveal" style={{ '--d': '240ms' }}>
            <a className="btn" href={cta} {...linkProps(cta)}>Entrar em contato</a>
            <a className="btn btn--ghost" href="#areas">Ver áreas de atuação</a>
          </div>
        </div>
        <div className="hero__art reveal" style={{ '--d': '200ms' }}>
          <Portrait fallback={<div className="monogram" aria-hidden="true"><span>{initials(site.nome)}</span></div>} />
        </div>
      </div>
    </section>
  );
}
