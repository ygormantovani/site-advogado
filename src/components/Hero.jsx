import { useEffect, useRef } from 'react';
import { site } from '../data/site.js';
import { isSet, linkProps } from '../lib/helpers.js';
import '../styles/hero.css';

export default function Hero({ cta }) {
  const heroRef = useRef(null);
  const photoRef = useRef(null);
  const t1Ref = useRef(null);
  const t2Ref = useRef(null);
  const { hero } = site;
  const partes = site.nome.split(' ');
  const primeiro = partes[0];
  const ultimo = partes.length > 1 ? partes[partes.length - 1] : '';
  const rotulosDir = site.areas.slice(0, 3).map((a) => a.nome);

  // Parallax suave do mouse (somente desktop e sem prefers-reduced-motion), lido uma vez na montagem.
  useEffect(() => {
    const root = heroRef.current;
    const photo = photoRef.current;
    if (!root || !photo || window.innerWidth <= 992 || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const movers = [t1Ref.current, t2Ref.current];
    let ready = false, mx = 0, my = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      photo.style.transform = `translateX(calc(-52.5% + ${cx * 6}px)) translateY(${cy * 6}px)`;
      movers.forEach((el) => { if (el) el.style.transform = `translate(${cx * -6}px, ${cy * -4}px)`; });
      raf = Math.abs(mx - cx) > 0.001 || Math.abs(my - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => {
      if (!ready) return;
      const r = root.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      start();
    };
    const leave = () => { mx = 0; my = 0; start(); };
    const timer = setTimeout(() => { ready = true; }, 1550);
    root.addEventListener('mousemove', move);
    root.addEventListener('mouseleave', leave);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      root.removeEventListener('mousemove', move);
      root.removeEventListener('mouseleave', leave);
    };
  }, []);

  const press = (e) => {
    const el = e.currentTarget;
    el.style.transform = 'scale(.98)';
    setTimeout(() => { el.style.transform = ''; }, 150);
  };

  return (
    <section id="inicio" className="ah" ref={heroRef}>
      <div className="ah__half ah__half--l">
        <div className="ah__top">{hero.rotulos.map((r) => <span key={r}>{r}</span>)}</div>
        <div className="ah__t1" ref={t1Ref}>
          <h1 className="ah__title ah-fade" style={{ '--d': '.15s' }} aria-label={site.nome}>{primeiro}</h1>
        </div>
        <div className="ah__invest ah-fade" style={{ '--d': '.52s' }}>
          <p>{site.frase}</p>
          <div className="ah__fig">
            <span className="ah__pre">Áreas</span>
            <span className="ah__num">{site.areas.length}</span>
            <span className="ah__pre">de atuação</span>
          </div>
        </div>
      </div>

      <div className="ah__half ah__half--r">
        <div className="ah__top">{rotulosDir.map((r) => <span key={r}>{r}</span>)}</div>
        <div className="ah__info ah-fade" style={{ '--d': '.28s' }}><p>{hero.apoio}</p></div>
        <div className="ah__ttl">
          <div className="ah__t2 ah-fade" ref={t2Ref} style={{ '--d': '.4s' }} aria-hidden="true">
            <div className="ah__title">{ultimo}</div>
            <span className="ah__sig">{hero.assinatura}</span>
          </div>
        </div>
        <a className="ah__card ah-fade" style={{ '--d': '.65s' }} href={cta} {...linkProps(cta)} onClick={press}>
          <p className="ah__ct">{hero.cartao[0]}<br />{hero.cartao[1]}</p>
          <div className="ah__row">
            <span className="ah__ico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
            <span className="ah__yr">
              <span className="ah__pre">{hero.cartaoPrefixo}</span>
              <span className="ah__num">{hero.cartaoScript}</span>
            </span>
          </div>
        </a>
      </div>

      {isSet(site.foto) && (
        <div className="ah__photo" ref={photoRef}>
          <img src={site.foto} alt={`Retrato profissional de ${site.nome}`} width={site.fotoLargura} height={site.fotoAltura} decoding="async" fetchpriority="high" />
        </div>
      )}
    </section>
  );
}
