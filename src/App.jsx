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
          <h1>De sistemas y redes a la <em>ciberseguridad.</em></h1>
          <p className="hero-lede">Técnico de SMR (2025), con prácticas de soporte remoto en Olinet y un proyecto propio de seguridad para laboratorios autorizados. Busco mi primera oportunidad junior para crecer dentro del sector.</p>
          <div className="hero-actions"><a className="button button-light" href={'mailto:' + email + '?subject=Oportunidad%20en%20ciberseguridad'}>Hablemos de una oportunidad <Arrow /></a><a className="text-link" href="#perfil">Conoce mi perfil <span>↓</span></a></div>
          <div className="hero-proof"><div><b>SMR</b><span>Titulación · 2025</span></div><div><b>IT</b><span>Prácticas de soporte</span></div><div><b>B1</b><span>Inglés</span></div></div>
        </div><HeroArt />
      </div><div className="hero-bottom"><span>DISPONIBLE PARA OPORTUNIDADES JUNIOR</span><span>MÁLAGA · HASTA 35 MIN · REMOTO EN ESPAÑA</span></div></section>

      <section className="intro-section content-wrap" id="perfil">
        <SectionTitle number="01" eyebrow="PUNTO DE PARTIDA" title={<>Experiencia en soporte.<br /><em>Mi entrada a seguridad.</em></>} />
        <div className="intro-body reveal"><p className="intro-lead">Aporto una base de sistemas y redes, experiencia inicial atendiendo incidencias y un objetivo claro: empezar mi carrera en ciberseguridad.</p><p>En Olinet di soporte remoto a usuarios y participé en el diagnóstico inicial de problemas de sistemas, aplicaciones y conectividad. Fuera del trabajo sigo estudiando redes, seguridad web, Linux y Windows; además, he creado Nmap-Ops, una aplicación para practicar con límites y evidencias claras.</p><div className="location-line"><span>⌖</span>La Cala del Moral, Málaga<i />Vehículo propio<i />Remoto desde España</div></div>
      </section>

      <section className="strength-section content-wrap" aria-labelledby="strength-title">
        <div className="strength-heading reveal"><p className="eyebrow">LO QUE YA PUEDO APORTAR</p><h2 id="strength-title">Junior en ciberseguridad.<br /><em>Con base para empezar.</em></h2></div>
        <div className="strength-grid">
          <article className="strength-card reveal"><small>01 / SOPORTE</small><h3>Diagnóstico inicial</h3><p>Prácticas reales revisando incidencias de sistemas, aplicaciones y conectividad con usuarios de clientes.</p></article>
          <article className="strength-card reveal"><small>02 / PERSONAS</small><h3>Trato con usuarios</h3><p>Soporte remoto y atención al cliente: experiencia escuchando, explicando y coordinándome con un equipo.</p></article>
          <article className="strength-card reveal"><small>03 / INICIATIVA</small><h3>Aprendizaje aplicado</h3><p>Estudio personal de redes y seguridad web convertido en un proyecto propio de Nmap para laboratorios autorizados.</p></article>
        </div>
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
          <article className="learning-card learning-accent reveal"><div className="learning-no">A / 03 <span>✳</span></div><h3>Seguridad ofensiva</h3><p>Quiero aprender a probar de forma autorizada, dejando claro el alcance y distinguiendo resultados de hipótesis.</p><div className="project-status"><i /> LABORATORIOS AUTORIZADOS</div></article>
        </div>
        <div className="project-spotlight reveal" aria-labelledby="project-title">
          <div className="project-copy">
            <p className="project-kicker">PROYECTO PROPIO · APLICACIÓN DE ESCRITORIO</p>
            <h3 id="project-title">Nmap-Ops</h3>
            <p>He diseñado y desarrollado una herramienta para practicar con Nmap en laboratorios autorizados. La idea central es sencilla: cada escaneo debe tener contexto, alcance claro y una revisión consciente antes de ejecutarse.</p>
            <div className="project-tech"><span>Electron</span><span>TypeScript</span><span>React</span><span>SQLite</span></div>
            <p className="project-ethics">Práctica únicamente en sistemas propios o con autorización expresa.</p>
          </div>
          <div className="project-flow" aria-label="Flujo de trabajo de Nmap-Ops">
            <div className="project-flow-heading"><span>FLUJO DE TRABAJO</span><span>01 — 03</span></div>
            <div className="project-step"><b>01</b><div><strong>Definir el alcance</strong><small>Los objetivos fuera del laboratorio quedan bloqueados.</small></div><i>✓</i></div>
            <div className="project-step"><b>02</b><div><strong>Revisar antes de ejecutar</strong><small>El comando se muestra y requiere autorización explícita.</small></div><i>✓</i></div>
            <div className="project-step"><b>03</b><div><strong>Separar hallazgo de hipótesis</strong><small>Los datos de Nmap y las referencias de vulnerabilidad conservan su evidencia.</small></div><i>✓</i></div>
            <div className="project-footer">SEGURIDAD · CONTEXTO · EVIDENCIA</div>
          </div>
        </div>
        <div className="education-strip reveal"><div><small>FORMACIÓN</small><strong>Sistemas Microinformáticos y Redes</strong><span>Grado Medio · 2025</span></div><i /><div><small>ACTIVIDAD</small><strong>Jornadas de hacking ético · BIG school</strong><span>Certificado de asistencia · 6 horas · 23 oct. 2026</span></div></div>

        <div className="credential-heading reveal"><p className="eyebrow">FORMACIÓN COMPLEMENTARIA · INTELIGENCIA ARTIFICIAL</p><p>Credenciales de asistencia, presentadas con el alcance y la duración que constan en cada certificado.</p></div>
        <div className="credential-grid">
          <article className="credential-card reveal"><small>BIG SCHOOL · 6 HORAS · 04 NOV 2026</small><h3>Curso de iniciación a la IA</h3><p>Certificado de asistencia al curso impartido por Jon Hernández.</p></article>
          <article className="credential-card reveal"><small>CENTEIA EDUCATION · 26–28 OCT 2026</small><h3>Tu Segundo Yo 24/7</h3><p>Certificado de asistencia tras completar tres clases en directo sobre inteligencia artificial.</p></article>
        </div>
      </section>

      <section className="focus-section"><div className="content-wrap focus-layout">
        <div className="focus-copy reveal"><p className="eyebrow"><i /> DIRECCIÓN PROFESIONAL</p><h2>Un primer paso.<br /><em>Un camino de crecimiento.</em></h2><p>Mi meta a largo plazo es Red Team. Mi primer paso es una oportunidad junior donde aprender con supervisión, contribuir desde mi base de sistemas y construir experiencia profesional en seguridad.</p></div>
        <div className="focus-options reveal"><div><b>01</b><p><strong>Ciberseguridad junior / trainee</strong><small>Seguridad web y pentesting con supervisión</small></p><Arrow /></div><div><b>02</b><p><strong>SOC N1 · Blue Team</strong><small>Operaciones y análisis inicial de seguridad</small></p><Arrow /></div><div><b>03</b><p><strong>Soporte IT, sistemas o redes</strong><small>Como puerta de entrada cercana a seguridad</small></p><Arrow /></div></div>
      </div></section>

      <section className="contact-section content-wrap" id="contacto"><div className="contact-panel reveal">
        <div className="contact-copy"><p className="eyebrow"><i /> SIGUIENTE CAPÍTULO</p><h2>¿Buscas a alguien con ganas de empezar?</h2><p>Busco puestos junior de ciberseguridad en Málaga y alrededores (hasta 35 minutos en coche) o en remoto desde España. También valoro puestos de soporte y sistemas con recorrido hacia seguridad.</p><a className="button button-dark" href={'mailto:' + email + '?subject=Oportunidad%20profesional'}>Escríbeme <Arrow /></a></div>
        <div className="contact-aside"><small>CONTACTO DIRECTO</small><a href={'mailto:' + email}>{email}<Arrow /></a><small>PERFIL TÉCNICO</small><a href={github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a></div>
      </div></section>
    </main>

    <footer className="site-footer"><div className="footer-inner"><a className="footer-brand" href="#inicio">JCRR<span>·</span></a><p>José Carlos Ruiz Ruiz<br /><span>La Cala del Moral · Málaga</span></p><small>CONSTRUIDO CON CURIOSIDAD Y GANAS DE APRENDER</small><a className="back-top" href="#inicio" aria-label="Volver arriba">↑</a></div></footer>
  </div>;
}
