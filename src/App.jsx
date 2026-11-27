import { site } from './data/site.js';
import { getContacts } from './lib/helpers.js';
import useReveal from './hooks/useReveal.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Areas from './components/Areas.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const contacts = getContacts(site);
  // CTA principal: WhatsApp ou e-mail; sem nenhum configurado, leva à seção de contato.
  const cta = contacts.find((c) => c.id !== 'instagram')?.href ?? '#contato';
  useReveal();

  return (
    <>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <Header cta={cta} />
      <main id="conteudo">
        <Hero cta={cta} />
        <Areas />
        <About />
        <Contact contacts={contacts} />
      </main>
      <Footer contacts={contacts} />
    </>
  );
}
