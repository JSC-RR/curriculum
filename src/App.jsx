import React from 'react';

export default function App() {
  return (
    <>
      <style>{`
        :root { color-scheme: light; font-family: Arial, Helvetica, sans-serif; color: #172b3a; background: #f5f8fa; }
        * { box-sizing: border-box; }
        body { margin: 0; }
        a { color: #087e8b; }
        .page { max-width: 980px; margin: 0 auto; padding: 28px 22px 56px; }
        .nav { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 48px; }
        .brand { color: #102a43; font-weight: 700; text-decoration: none; }
        .nav-links { display: flex; gap: 20px; flex-wrap: wrap; }
        .nav-links a { text-decoration: none; color: #486581; font-size: 14px; }
        .hero { border-left: 4px solid #087e8b; padding: 8px 0 8px 24px; margin: 0 0 52px; }
        .eyebrow { color: #087e8b; font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
        h1 { max-width: 760px; margin: 12px 0; color: #102a43; font-size: clamp(32px, 6vw, 52px); line-height: 1.08; }
        h2 { color: #102a43; font-size: 24px; margin: 0 0 16px; }
        h3 { color: #102a43; font-size: 17px; margin: 0 0 7px; }
        p { line-height: 1.65; margin: 0 0 12px; color: #334e68; }
        .intro { max-width: 720px; font-size: 18px; }
        .buttons { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 20px; }
        .button { border: 1px solid #087e8b; border-radius: 6px; padding: 10px 15px; text-decoration: none; font-weight: 700; }
        .button.primary { background: #087e8b; color: #fff; }
        section { margin: 0 0 44px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; }
        .card { background: #fff; border: 1px solid #d9e2ec; border-radius: 10px; padding: 20px; }
        .meta { color: #627d98; font-size: 14px; margin-bottom: 9px; }
        .list { margin: 8px 0 0; padding-left: 20px; color: #334e68; line-height: 1.6; }
        .note { border: 1px solid #d9e2ec; background: #eef6f7; border-radius: 8px; padding: 16px 18px; color: #334e68; line-height: 1.6; }
        footer { border-top: 1px solid #d9e2ec; padding-top: 20px; color: #627d98; font-size: 14px; }
        @media (max-width: 620px) { .page { padding: 20px 16px 40px; } .nav { align-items: flex-start; flex-direction: column; margin-bottom: 34px; } .hero { padding-left: 16px; margin-bottom: 38px; } }
      `}</style>
      <main className="page">
        <nav className="nav" aria-label="Navegación principal">
          <a className="brand" href="#inicio">José Carlos Ruiz Ruiz</a>
          <div className="nav-links">
            <a href="#experiencia">Experiencia</a>
            <a href="#formacion">Formación</a>
            <a href="#objetivo">Objetivo</a>
            <a href="#contacto">Contacto</a>
          </div>
        </nav>

        <header className="hero" id="inicio">
          <div className="eyebrow">Primera oportunidad en ciberseguridad</div>
          <h1>Técnico de Sistemas y Redes con ganas de crecer en ciberseguridad.</h1>
          <p className="intro">Soy titulado en Sistemas Microinformáticos y Redes (SMR, 2025). Tengo experiencia de prácticas en soporte informático remoto y actualmente trabajo de cara al público. Busco una oportunidad junior donde aprender y aportar compromiso.</p>
          <div className="buttons">
            <a className="button primary" href="mailto:Ruiz.josecarlos.2006@gmail.com">Contactar por email</a>
            <a className="button" href="https://github.com/JSC-RR" target="_blank" rel="noreferrer">Ver GitHub</a>
          </div>
        </header>

        <section id="experiencia">
          <h2>Experiencia</h2>
          <div className="grid">
            <article className="card">
              <div className="meta">7 oct. - 22 dic. 2025 · Prácticas FCT</div>
              <h3>Olinet · Soporte informático</h3>
              <ul className="list">
                <li>Soporte remoto y asistencia a usuarios de clientes, incluidas farmacias y oficinas.</li>
                <li>Diagnóstico inicial de incidencias de sistemas, aplicaciones y conectividad.</li>
                <li>Colaboración en tareas relacionadas con sistemas y servidores de clientes y en un proyecto de pantallas digitales informativas para un centro educativo.</li>
              </ul>
            </article>
            <article className="card">
              <div className="meta">dic. 2026 - actualidad</div>
              <h3>Carrefour · Productos frescos</h3>
              <p>Atención al cliente y tareas propias de frutería y de la sección de productos fríos, en coordinación con el equipo.</p>
            </article>
          </div>
        </section>

        <section id="formacion">
          <h2>Formación y aprendizaje</h2>
          <div className="grid">
            <article className="card">
              <h3>Sistemas Microinformáticos y Redes</h3>
              <p>Grado Medio · Titulado en 2025</p>
            </article>
            <article className="card">
              <h3>Hacking ético</h3>
              <p>Certificado de asistencia a jornadas de BIG school · 6 horas · 23/10/2026.</p>
            </article>
            <article className="card">
              <h3>Estudio personal</h3>
              <p>Fundamentos de redes y ciberseguridad, Nmap/Zenmap, HTTP y seguridad web, familiarización inicial con Burp Suite, Linux y Windows.</p>
            </article>
          </div>
          <p className="meta" style={{marginTop: 14}}>Inglés B1 · La Cala del Moral, Málaga · Vehículo propio</p>
        </section>

        <section id="objetivo">
          <h2>Qué busco</h2>
          <div className="note">Me interesa especialmente la seguridad ofensiva, Red Team y pentesting ético. También estoy abierto a empezar en SOC N1, Blue Team, operaciones de seguridad, soporte IT, sistemas o redes. Mi formación en ciberseguridad es inicial y autodidacta; todavía no tengo experiencia laboral en ciberseguridad.</div>
        </section>

        <section id="contacto">
          <h2>Contacto</h2>
          <p>Estoy buscando una oportunidad junior en Málaga y alrededores, así como opciones híbridas o remotas desde España.</p>
          <a href="mailto:Ruiz.josecarlos.2006@gmail.com">Ruiz.josecarlos.2006@gmail.com</a>
        </section>
        <footer>José Carlos Ruiz Ruiz · La Cala del Moral, Málaga · <a href="https://github.com/JSC-RR">GitHub</a></footer>
      </main>
    </>
  );
}

