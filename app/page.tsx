import { business, waLink } from "@/lib/business";

export default function Home() {
  const wa = waLink();

  return (
    <>
      <header className="top">
        <div className="wrap top-inner">
          <span className="brand">{business.name}</span>
          <a
            className="btn btn-small"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <p className="kicker">{business.location}</p>
            <h1 className="headline">{business.tagline}</h1>
            <p className="lead">{business.intro}</p>
            <div className="actions">
              <a
                className="btn"
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escríbenos por WhatsApp
              </a>
              <a className="btn btn-ghost" href="#productos">
                Ver productos
              </a>
            </div>
          </div>
          {/* Foto principal pendiente: reemplazar por una foto real del jamón */}
          <div className="wrap">
            <div className="photo photo-hero">
              <span>Foto del producto</span>
            </div>
          </div>
        </section>

        <section id="productos" className="section">
          <div className="wrap">
            <h2>Nuestros productos</h2>
            <div className="cards">
              {business.products.map((product) => (
                <article key={product.name} className="card">
                  <div className="photo photo-card">
                    <span>Foto</span>
                  </div>
                  <div className="card-body">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p className="price">{product.price}</p>
                    <a
                      className="btn btn-small"
                      href={waLink(
                        `Hola, quiero información sobre ${product.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Preguntar
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="nosotros" className="section section-alt">
          <div className="wrap">
            <h2>Sobre nosotros</h2>
            <p className="story">{business.story}</p>
          </div>
        </section>

        <section id="como-pedir" className="section">
          <div className="wrap">
            <h2>Cómo pedir</h2>
            <ol className="steps">
              {business.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-num">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              className="btn"
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </section>

        <section id="preguntas" className="section section-alt">
          <div className="wrap">
            <h2>Preguntas frecuentes</h2>
            <div className="faq">
              {business.faq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section contact">
          <div className="wrap">
            <h2>Contacto</h2>
            <p className="lead">
              ¿Tienes dudas o quieres hacer un pedido? Escríbenos.
            </p>
            <div className="actions">
              <a
                className="btn"
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escríbenos por WhatsApp
              </a>
              {business.phone ? (
                <a className="btn btn-ghost" href={`tel:${business.phone}`}>
                  Llamar: {business.phone}
                </a>
              ) : null}
              {business.facebook ? (
                <a
                  className="btn btn-ghost"
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              ) : null}
            </div>
            {business.hours ? <p className="meta">Horario: {business.hours}</p> : null}
            {business.delivery ? (
              <p className="meta">Entrega: {business.delivery}</p>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>{business.name}</span>
          <span>{business.location}</span>
        </div>
      </footer>
    </>
  );
}
