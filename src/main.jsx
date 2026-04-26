import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BookOpen,
  CalendarDays,
  ChevronRight,
  Church,
  Facebook,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Phone,
  Sprout,
  Store,
  Trees,
  Users,
  X,
} from 'lucide-react';
import './styles.css';

const navItems = [
  ['Início', 'inicio'],
  ['Sobre', 'sobre'],
  ['Projetos', 'projetos'],
  ['Turismo Rural', 'turismo'],
  ['Galeria', 'galeria'],
  ['Notícias', 'noticias'],
  ['Parceiros', 'parceiros'],
  ['Contato', 'contato'],
];

const impactCards = [
  { icon: Trees, value: '+500', text: 'árvores plantadas em ação ambiental' },
  { icon: CalendarDays, value: 'Eventos', text: 'culturais e comunitários realizados' },
  { icon: HeartHandshake, value: 'Parcerias', text: 'com poder público e comércio local' },
  { icon: Users, value: 'Comunidade', text: 'ativa, unida e engajada' },
];

const workCards = [
  { icon: HandHeart, title: 'Desenvolvimento comunitário', text: 'Projetos coletivos que fortalecem vínculos, participação social e melhoria da qualidade de vida.' },
  { icon: BookOpen, title: 'Valorização cultural', text: 'Preservação das tradições, memórias, sabores e saberes da comunidade de São Lourenço.' },
  { icon: Mountain, title: 'Turismo local', text: 'Criação de experiências rurais conectadas à natureza, hospitalidade e identidade regional.' },
  { icon: Leaf, title: 'Sustentabilidade ambiental', text: 'Ações de preservação, educação ambiental e cuidado com o território.' },
  { icon: GraduationCap, title: 'Capacitação e oportunidades', text: 'Iniciativas que ampliam habilidades, renda e caminhos para moradores e produtores.' },
];

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80',
    title: 'Projeto Plantando Esperança',
    details: ['Objetivo: promover consciência ambiental e solidariedade', 'Resultado: plantio de 500 árvores', 'Impacto: fortalecimento do senso comunitário e preservação ambiental'],
  },
  {
    image: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=1000&q=80',
    title: 'Festival Gastronômico "Sabores e Raízes"',
    details: ['Evento cultural e gastronômico da comunidade', 'Objetivo: valorizar tradições e gerar renda', 'Participação de moradores e produtores locais', 'Fortalecimento da economia local', 'Integração entre comunidade e visitantes'],
    note: 'O evento destacou receitas tradicionais e ingredientes locais, fortalecendo a identidade cultural da região.',
  },
  {
    image: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=1000&q=80',
    title: 'Ações Educativas e Culturais',
    details: ['Atividades com escolas', 'Eventos educativos e culturais voltados para alunos da rede pública'],
  },
  {
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
    title: 'Capacitações e Desenvolvimento',
    details: ['Apoio a capacitações voltadas ao desenvolvimento de habilidades', 'Geração de oportunidades na comunidade'],
  },
];

const futureItems = [
  {
    icon: Mountain,
    title: 'Turismo Rural',
    text: 'A valorização do turismo é vista como estratégia para desenvolvimento econômico da região.',
    points: ['Fortalecimento da identidade local', 'Criação de experiências para visitantes', 'Integração com o comércio e eventos'],
  },
  {
    icon: Store,
    title: 'Fortalecimento da produção local',
    text: 'Apoio ao artesanato, à produção comunitária e ao empreendedorismo como caminhos para gerar renda.',
    points: ['Geração de renda', 'Valorização de talentos locais', 'Incentivo ao empreendedorismo'],
  },
  {
    icon: Church,
    title: 'Cultura e reconhecimento',
    text: 'A associação conquistou reconhecimento como Ponto de Cultura, reforçando sua importância no cenário cultural local.',
    points: ['Memória comunitária', 'Tradições vivas', 'Maior presença institucional'],
  },
];

const partners = ['Prefeitura de Itamarati de Minas', 'Comércio local', 'Comunidade rural', 'Instituições e apoiadores'];

const gallery = [
  ['Plantio de árvores', 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=900&q=80'],
  ['Eventos gastronômicos', 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80'],
  ['Ações educativas', 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80'],
  ['Encontros comunitários', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80'],
  ['Projetos em andamento', 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80'],
  ['Turismo rural', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'],
];

const news = [
  ['Festival Gastronômico movimenta comunidade', 'Sabores, receitas tradicionais e produtores locais fortaleceram a economia e a identidade da região.', '18 mai. 2026'],
  ['Ações educativas com escolas locais', 'Atividades aproximam alunos da rede pública de temas ambientais, culturais e comunitários.', '02 jun. 2026'],
  ['Novos projetos em desenvolvimento', 'Turismo rural, produção local e cultura seguem como frentes estratégicas para São Lourenço.', '24 jun. 2026'],
  ['Capacitações e iniciativas comunitárias', 'Moradores participam de atividades voltadas à geração de oportunidades e autonomia local.', '10 jul. 2026'],
];

const participation = [
  ['Seja voluntário', 'Doe tempo, talento e presença para fortalecer as ações comunitárias.'],
  ['Apoie os projetos', 'Contribua com recursos, materiais, serviços ou divulgação.'],
  ['Seja parceiro', 'Construa iniciativas junto à associação e à comunidade local.'],
  ['Participe dos eventos', 'Valorize a cultura, a produção e o turismo rural de São Lourenço.'],
];

function Header() {
  const [open, setOpen] = useState(false);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Associação São Lourenço">
        <span className="brand-mark"><Sprout size={24} /></span>
        <span>
          <strong>Associação São Lourenço</strong>
          <small>Itamarati de Minas/MG</small>
        </span>
      </a>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Menu principal">
        {navItems.map(([label, id]) => (
          <button key={id} type="button" onClick={() => goTo(id)}>{label}</button>
        ))}
        <button className="nav-cta" type="button" onClick={() => goTo('participar')}>Como Participar</button>
      </nav>
      <button className="menu-button" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <span className="eyebrow">Comunidade rural de São Lourenço</span>
        <h1>Desenvolvendo pessoas, fortalecendo a comunidade e valorizando as raízes de São Lourenço.</h1>
        <p>A Associação de Desenvolvimento Comunitário de São Lourenço atua com iniciativas sociais, culturais, ambientais e turísticas, promovendo transformação real na comunidade rural de Itamarati de Minas.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projetos">Conheça nossos projetos</a>
          <a className="button secondary" href="#contato">Fale conosco</a>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, children }) {
  return (
    <div className="section-title">
      <span>{kicker}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function ImpactSection() {
  return (
    <section className="section impact-section" aria-labelledby="impacto-title">
      <SectionTitle kicker="Nosso Impacto" title="Resultados que nascem da ação coletiva">
        Cada iniciativa fortalece o território, aproxima pessoas e abre novos caminhos para o futuro da comunidade.
      </SectionTitle>
      <div className="impact-grid">
        {impactCards.map(({ icon: Icon, value, text }) => (
          <article className="impact-card" key={text}>
            <Icon aria-hidden="true" />
            <strong>{value}</strong>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section className="section muted">
      <SectionTitle kicker="O que fazemos" title="Frentes de atuação integradas" />
      <div className="cards five">
        {workCards.map(({ icon: Icon, title, text }) => (
          <article className="info-card" key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="sobre" className="section split-section">
      <div>
        <SectionTitle kicker="Sobre a Associação" title="Uma história construída por moradores" />
        <p className="lead">A Associação de Desenvolvimento Comunitário de São Lourenço nasceu da união de moradores com um propósito claro: melhorar a realidade da comunidade por meio da ação coletiva.</p>
        <p>Tudo começou em 2021, com iniciativas de mobilização social que deram origem a projetos ambientais, culturais e de desenvolvimento local.</p>
      </div>
      <div className="timeline">
        <article>
          <span>Marco inicial</span>
          <h3>Plantando Esperança</h3>
          <p>O projeto Plantando Esperança marcou o início do movimento, com o plantio de aproximadamente 500 árvores, em um gesto de solidariedade e preservação ambiental.</p>
        </article>
        <article>
          <span>Conquista importante</span>
          <h3>Sede comunitária revitalizada</h3>
          <p>Em 2022, foi inaugurada a sede da associação, instalada em uma antiga escola revitalizada, tornando-se um espaço para projetos comunitários, ações ambientais, capacitações e desenvolvimento do turismo local.</p>
        </article>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projetos" className="section projects-section">
      <SectionTitle kicker="Projetos e Ações Realizadas" title="Iniciativas com impacto social, cultural e ambiental" />
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img src={project.image} alt={project.title} loading="lazy" />
            <div>
              <h3>{project.title}</h3>
              <ul>
                {project.details.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {project.note && <p>{project.note}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FutureSection() {
  return (
    <section id="turismo" className="section future-section">
      <SectionTitle kicker="Projetos em Andamento e Futuro" title="São Lourenço como referência em desenvolvimento rural" />
      <div className="future-grid">
        {futureItems.map(({ icon: Icon, title, text, points }) => (
          <article className="future-card" key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
            <ul>
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function PartnersSection() {
  return (
    <section id="parceiros" className="section partners-section">
      <SectionTitle kicker="Parceiros e Apoiadores" title="Uma rede que faz a transformação acontecer">
        A união desses parceiros é essencial para o sucesso das ações.
      </SectionTitle>
      <div className="partner-row">
        {partners.map((partner) => <span key={partner}>{partner}</span>)}
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="galeria" className="section gallery-section">
      <SectionTitle kicker="Galeria" title="Momentos da comunidade em ação" />
      <div className="gallery-grid">
        {gallery.map(([label, image]) => (
          <figure key={label}>
            <img src={image} alt={label} loading="lazy" />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function NewsSection() {
  return (
    <section id="noticias" className="section news-section">
      <SectionTitle kicker="Notícias e Atualizações" title="Acompanhe os próximos passos" />
      <div className="cards four">
        {news.map(([title, text, date]) => (
          <article className="news-card" key={title}>
            <time>{date}</time>
            <h3>{title}</h3>
            <p>{text}</p>
            <a href="#contato">Ler mais <ChevronRight size={16} aria-hidden="true" /></a>
          </article>
        ))}
      </div>
    </section>
  );
}

function ParticipationSection() {
  return (
    <section id="participar" className="section participation-section">
      <div className="participation-copy">
        <span className="eyebrow">Como Participar</span>
        <h2>Você pode fazer parte dessa transformação.</h2>
        <p>Entre em contato e venha construir essa história com a gente.</p>
        <a className="button primary" href="https://wa.me/5532984238418" target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
      </div>
      <div className="participation-grid">
        {participation.map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contato" className="section contact-section">
      <div className="contact-info">
        <SectionTitle kicker="Contato" title="Fale com a Associação" />
        <p>Estamos abertos a parcerias, visitas, voluntariado e novas ideias para fortalecer São Lourenço.</p>
        <ul className="contact-list">
          <li><MapPin /> Comunidade de São Lourenço - Itamarati de Minas/MG</li>
          <li><Instagram /> @visitesaolourenco_itamarati</li>
          <li><Facebook /> Associação São Lourenço</li>
          <li><Phone /> 32 98423-8418</li>
        </ul>
        <a className="whatsapp-link" href="https://wa.me/5532984238418" target="_blank" rel="noreferrer">Abrir conversa no WhatsApp</a>
      </div>
      <form className="contact-form" aria-label="Formulário de contato">
        <label>Nome<input type="text" name="nome" autoComplete="name" required /></label>
        <label>E-mail<input type="email" name="email" autoComplete="email" required /></label>
        <label>Telefone<input type="tel" name="telefone" autoComplete="tel" /></label>
        <label>Mensagem<textarea name="mensagem" rows="5" required /></label>
        <button className="button primary" type="submit">Enviar mensagem</button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>Associação de Desenvolvimento Comunitário de São Lourenço</strong>
        <p>Desenvolvimento comunitário, cultura, sustentabilidade e turismo rural em Itamarati de Minas/MG.</p>
      </div>
      <div className="footer-links">
        {navItems.slice(0, 6).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
      <div className="socials">
        <a href="https://www.instagram.com/visitesaolourenco_itamarati" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram /></a>
        <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook /></a>
        <a href="mailto:contato@associacaosaolourenco.org.br" aria-label="E-mail"><Mail /></a>
      </div>
      <small>© 2026 Associação São Lourenço. Todos os direitos reservados.</small>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ImpactSection />
        <WorkSection />
        <AboutSection />
        <ProjectsSection />
        <FutureSection />
        <PartnersSection />
        <GallerySection />
        <NewsSection />
        <ParticipationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
