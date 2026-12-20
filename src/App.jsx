import React, { useEffect, useState } from 'react';

const email = 'ruiz.josecarlos.2006@gmail.com';
const github = 'https://github.com/JSC-RR';

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function SectionTitle({ number, eyebrow, title, copy }) {
  return <div className="section-title reveal"><div className="section-index">{number}<i /></div><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div></div>;
}

function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <div className="art-top"><span>JCRR / FIELD NOTES</span><span>01 — 26</span></div>
    <svg viewBox="0 0 520 520" fill="none">
      <circle className="orbit" cx="260" cy="260" r="205" /><circle className="orbit orbit-dash" cx="260" cy="260" r="154" />
      <path className="diagram-line" d="M260 56v83M260 381v83M56 260h83M381 260h83M115 115l59 59M346 346l59 59M405 115l-59 59M174 346l-59 59" />
      <path className="shield" d="M260 139 351 176v72c0 65-37 111-91 143-54-32-91-78-91-143v-72l91-37Z" />
      <path className="house" d="m210 244 50-42 50 42M220 239v63h80v-63M248 302v-42h24v42M260 156v27M183 184l20 13M337 184l-20 13" />
      <circle className="node" cx="260" cy="56" r="5" /><circle className="node" cx="464" cy="260" r="5" /><circle className="node" cx="260" cy="464" r="5" /><circle className="node" cx="56" cy="260" r="5" />
    </svg>
    <div className="art-caption"><i /> APRENDIZAJE CONTINUO <span>— FOCO EN SEGURIDAD</span></div>
    <div className="art-note">SISTEMAS<br />REDES<br />SEGURIDAD</div>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add('motion-ready');
    return () => { observer.disconnect(); document.documentElement.classList.remove('motion-ready'); };
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header"><div className="header-inner">
      <a className="brand" href="#inicio" onClick={closeMenu} aria-label="José Carlos Ruiz Ruiz, inicio"><span className="brand-mark">JC</span><span className="brand-name">JOSÉ CARLOS RUIZ RUIZ<small>TECNOLOGÍA · CIBERSEGURIDAD</small></span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
      <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal"><a href="#perfil" onClick={closeMenu}>Perfil</a><a href="#experiencia" onClick={closeMenu}>Experiencia</a><a href="#aprendizaje" onClick={closeMenu}>Aprendizaje</a><a className="nav-contact" href="#contacto" onClick={closeMenu}>Contacto <Arrow /></a></nav>
    </div></header>

    <main id="contenido">
      <section className="hero" id="inicio"><div className="hero-inner">
        <div className="hero-copy"><p className="eyebrow hero-eyebrow"><i /> PERFIL JUNIOR · MÁLAGA, ESPAÑA</p>
          <h1>Tecnología con una vocación clara: <em>protegerla.</em></h1>
          <p className="hero-lede">Técnico de Sistemas Microinformáticos y Redes, con experiencia inicial en soporte y un objetivo firme: dar mi primer paso profesional en ciberseguridad.</p>
          <div className="hero-actions"><a className="button button-light" href={'mailto:' + email + '?subject=Oportunidad%20en%20ciberseguridad'}>Hablemos de una oportunidad <Arrow /></a><a className="text-link" href="#perfil">Conoce mi perfil <span>↓</span></a></div>
          <div className="hero-proof"><div><b>SMR</b><span>Titulación · 2025</span></div><div><b>IT</b><span>Prácticas de soporte</span></div><div><b>B1</b><span>Inglés</span></div></div>
        </div><HeroArt />
      </div><div className="hero-bottom"><span>DISPONIBLE PARA OPORTUNIDADES JUNIOR</span><span>MÁLAGA · HÍBRIDO · REMOTO EN ESPAÑA</span></div></section>

      <section className="intro-section content-wrap" id="perfil">
        <SectionTitle number="01" eyebrow="PUNTO DE PARTIDA" title={<>Base técnica.<br /><em>Motivación con propósito.</em></>} />
        <div className="intro-body reveal"><p className="intro-lead">Quiero empezar desde una posición junior, aprender junto a un equipo y convertir una base técnica en experiencia real de seguridad.</p><p>Mi formación en SMR y las prácticas de soporte me acercaron al funcionamiento diario de equipos, aplicaciones y conectividad. Ahora amplío esa base con estudio personal de redes y ciberseguridad, con especial interés en seguridad ofensiva y Red Team.</p><div className="location-line"><span>⌖</span>La Cala del Moral, Málaga<i />Vehículo propio<i />Remoto desde España</div></div>
      </section>

      <section className="experience-section" id="experiencia"><div className="content-wrap">
        <SectionTitle number="02" eyebrow="TRAYECTORIA" title="Experiencia que suma." copy="He trabajado con personas, incidencias y tareas que exigen atención, comunicación y constancia." />
        <div className="timeline">
          <article className="timeline-item reveal"><div className="timeline-date"><b>2025</b><small>7 OCT — 22 DIC</small></div><div className="timeline-card"><div className="card-kicker">PRÁCTICAS FCT <i>·</i> SOPORTE INFORMÁTICO</div><h3>Olinet</h3><p>Soporte remoto y asistencia a usuarios de clientes, incluidas farmacias y oficinas.</p><ul><li>Diagnóstico inicial de incidencias de sistemas, aplicaciones y conectividad.</li><li>Colaboración en tareas relacionadas con sistemas y servidores de clientes.</li><li>Participación en un proyecto de pantallas digitales informativas para un centro educativo.</li></ul></div></article>
          <article className="timeline-item reveal"><div className="timeline-date"><b>2026</b><small>DESDE 9 DIC</small></div><div className="timeline-card"><div className="card-kicker">ATENCIÓN AL CLIENTE <i>·</i> PRODUCTOS FRESCOS</div><h3>Carrefour</h3><p>Trabajo en frutería y productos refrigerados, atendiendo a clientes y coordinándome con el equipo.</p><div className="tags"><span>COMUNICACIÓN</span><span>TRABAJO EN EQUIPO</span><span>RESPONSABILIDAD</span></div></div></article>
        </div>
      </div></section>

      <section className="learning-section content-wrap" id="aprendizaje">
        <SectionTitle number="03" eyebrow="BASE TÉCNICA" title="Aprender haciendo." copy="Una base en construcción, con práctica personal y curiosidad por entender cómo funcionan los sistemas y cómo protegerlos." />
        <div className="learning-grid">
          <article className="learning-card reveal"><div className="learning-no">A / 01 <span>↗</span></div><h3>Redes y sistemas</h3><p>Fundamentos de redes, Windows y Linux, y diagnóstico inicial de conectividad.</p><div className="tags"><span>REDES</span><span>WINDOWS</span><span>LINUX</span></div></article>
          <article className="learning-card reveal"><div className="learning-no">A / 02 <span>⌘</span></div><h3>Seguridad y web</h3><p>Fundamentos de ciberseguridad, HTTP y seguridad web. Familiarización inicial con herramientas de análisis.</p><div className="tags"><span>HTTP</span><span>NMAP / ZENMAP</span><span>BURP · INICIAL</span></div></article>
          <article className="learning-card learning-accent reveal"><div className="learning-no">A / 03 <span>✳</span></div><h3>Nmap-Ops</h3><p>Proyecto personal de aprendizaje en desarrollo, pensado como referencia rápida para organizar notas y comandos de Nmap.</p><div className="project-status"><i /> PROYECTO EN DESARROLLO</div></article>
        </div>
        <div className="education-strip reveal"><div><small>FORMACIÓN</small><strong>Sistemas Microinformáticos y Redes</strong><span>Grado Medio · 2025</span></div><i /><div><small>ACTIVIDAD</small><strong>Jornadas de hacking ético · BIG school</strong><span>Certificado de asistencia · 6 horas · 23 oct. 2026</span></div></div>
      </section>

      <section className="focus-section"><div className="content-wrap focus-layout">
        <div className="focus-copy reveal"><p className="eyebrow"><i /> DIRECCIÓN PROFESIONAL</p><h2>Un primer paso.<br /><em>Un camino de crecimiento.</em></h2><p>Mi meta a largo plazo es la seguridad ofensiva. Para entrar en el sector, estoy abierto a oportunidades junior y de formación práctica donde pueda aprender, contribuir y construir experiencia.</p></div>
        <div className="focus-options reveal"><div><b>01</b><p><strong>SOC N1 · Blue Team</strong><small>Operaciones y análisis inicial de seguridad</small></p><Arrow /></div><div><b>02</b><p><strong>Soporte IT con foco en seguridad</strong><small>Soporte técnico, sistemas y redes</small></p><Arrow /></div><div><b>03</b><p><strong>Ciberseguridad junior / trainee</strong><small>Incluida seguridad ofensiva supervisada</small></p><Arrow /></div></div>
      </div></section>

      <section className="contact-section content-wrap" id="contacto"><div className="contact-panel reveal">
        <div className="contact-copy"><p className="eyebrow"><i /> SIGUIENTE CAPÍTULO</p><h2>¿Buscas a alguien con ganas de empezar?</h2><p>Estoy abierto a conversar sobre puestos junior de ciberseguridad, soporte, sistemas y redes en Málaga, en formato híbrido o remoto desde España.</p><a className="button button-dark" href={'mailto:' + email + '?subject=Oportunidad%20profesional'}>Escríbeme <Arrow /></a></div>
        <div className="contact-aside"><small>CONTACTO DIRECTO</small><a href={'mailto:' + email}>{email}<Arrow /></a><small>PERFIL TÉCNICO</small><a href={github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a></div>
      </div></section>
    </main>

    <footer className="site-footer"><div className="footer-inner"><a className="footer-brand" href="#inicio">JCRR<span>·</span></a><p>José Carlos Ruiz Ruiz<br /><span>La Cala del Moral · Málaga</span></p><small>CONSTRUIDO CON CURIOSIDAD Y GANAS DE APRENDER</small><a className="back-top" href="#inicio" aria-label="Volver arriba">↑</a></div></footer>
  </div>;
}
