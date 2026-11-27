import { useState } from 'react';
import { site } from '../data/site.js';
import { isSet } from '../lib/helpers.js';

// Retrato com dimensões definidas (sem deslocamento de layout). Sem foto, mostra o fallback.
export default function Portrait({ fallback = null, decorative = false, lazy = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!isSet(site.foto) || failed) return fallback;
  return (
    <img
      className={`portrait ${className}`}
      src={site.foto}
      alt={decorative ? '' : `Retrato profissional de ${site.nome}`}
      width={site.fotoLargura}
      height={site.fotoAltura}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
