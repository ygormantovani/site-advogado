import { isExternal, linkProps } from '../lib/helpers.js';

export default function Contact({ contacts }) {
  return (
    <section id="contato" className="section section--dark">
      <div className="wrap contact">
        <div className="reveal">
          <h2>Fale com o escritório</h2>
          <p className="lead">Escolha o canal mais conveniente para pedir informações sobre o atendimento.</p>
        </div>
        {contacts.length ? (
          <ul className="channels reveal" style={{ '--d': '120ms' }}>
            {contacts.map((c) => (
              <li key={c.id}>
                <a href={c.href} {...linkProps(c.href)}>
                  <span className="channels__k">{c.label}</span>
                  <span className="channels__v">{c.text}</span>
                  {isExternal(c.href) && <span className="sr"> (abre em nova aba)</span>}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="reveal">Os canais de contato serão divulgados em breve.</p>
        )}
      </div>
    </section>
  );
}
