import { site } from '../data/site.js';
import Portrait from './Portrait.jsx';

export default function About() {
  const info = [['Registro profissional', site.oab], ['Cidade', site.cidade], ...site.informacoes.map((i) => [i.rotulo, i.valor])];
  return (
    <section id="sobre" className="section">
      <div className="wrap about">
        <Portrait decorative lazy className="about__photo reveal" />
        <div className="about__text reveal">
          <h2>Sobre o profissional</h2>
          {site.bio.map((p) => <p key={p}>{p}</p>)}
          <dl className="info">
            {info.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
