import { site } from '../data/site.js';

export default function Areas() {
  return (
    <section id="areas" className="section">
      <div className="wrap">
        <div className="section__head reveal">
          <h2>Áreas de atuação</h2>
          <p className="lead">Situações em que o escritório pode orientar e acompanhar o cliente.</p>
        </div>
        <ul className="areas">
          {site.areas.map((a, i) => (
            <li key={a.nome} className="area reveal" style={{ '--d': `${(i % 3) * 80}ms` }}>
              <h3>{a.nome}</h3>
              <p>{a.descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
