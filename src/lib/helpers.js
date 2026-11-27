// Um valor só conta como configurado se não estiver vazio nem entre [colchetes].
export const isSet = (v) => typeof v === 'string' && v.trim() !== '' && !/^\[.*\]$/.test(v.trim());

const digits = (v) => String(v ?? '').replace(/\D/g, '');

export const whatsappUrl = (s) =>
  isSet(s.whatsapp) && digits(s.whatsapp).length >= 12
    ? `https://wa.me/${digits(s.whatsapp)}?text=${encodeURIComponent(s.mensagemWhatsapp)}`
    : '';
export const emailUrl = (s) => (isSet(s.email) && s.email.includes('@') ? `mailto:${s.email.trim()}` : '');
export const instagramUrl = (s) => (isSet(s.instagram) && /^https?:\/\//.test(s.instagram.trim()) ? s.instagram.trim() : '');

// Canais de contato configurados, na ordem de exibição.
export const getContacts = (s) =>
  [
    { id: 'whatsapp', label: 'WhatsApp', text: 'Enviar mensagem', href: whatsappUrl(s) },
    { id: 'email', label: 'E-mail', text: s.email?.trim(), href: emailUrl(s) },
    { id: 'instagram', label: 'Instagram', text: '@' + String(s.instagram).replace(/\/+$/, '').split('/').pop().split('?')[0], href: instagramUrl(s) },
  ].filter((c) => c.href);

export const isExternal = (href) => /^https?:/.test(href);
export const linkProps = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export const initials = (name) => {
  if (!isSet(name)) return '§';
  const i = name.trim().split(/\s+/).filter((w) => !/^(dr|dra|de|da|do|das|dos|e)\.?$/i.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  return i || '§';
};
