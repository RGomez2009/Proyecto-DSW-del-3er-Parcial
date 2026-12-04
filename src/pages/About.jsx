import './About.css'

function About() {
  return (
    <main className="about-page">
      <section className="about-card">
        <p className="about-eyebrow">Conoce nuestra plataforma</p>
        <h1>About</h1>
        <p className="about-description">
          Te damos la bienvenida a CEDIFUNDE conocimiento, una plataforma sin
          fines de lucro con la intención de ayudar a estudiantes de bachillerato
          a mejorar su desempeño académico. Nuestro deseo es formar una comunidad
          que pueda apoyarse a sí misma con repasos que permitan a los alumnos
          mejorar constantemente.
        </p>

        <div className="about-team">
          <h2>Nuestro equipo</h2>
          <p>Nuestros nombres:</p>
          <ul>
            <li>David Ruiz</li>
            <li>Diego Mireles</li>
            <li>Fernando Rivas</li>
            <li>Pavel Ávila</li>
            <li>Rodrigo Ornelas</li>
          </ul>
        </div>
      </section>
    </main>
  )
}

export default About
