import type { CSSProperties } from "react";

// Para agregar un proyecto: copia un bloque, sube sus dos capturas a
// public/img/portfolio/ como `<slug>-desktop.jpg` (1440x900) y
// `<slug>-mobile.jpg` (585x1266) y completa los datos.
// `tint` es el color de fondo de la vitrina y `accent` el color de la marca.
type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  domain: string;
  tint: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    slug: "sonorainvasion",
    title: "Sonora Invasión",
    category: "Música y eventos",
    description:
      "Sitio para una orquesta tropical de la Región de O'Higgins. El video de portada pone el ambiente y cada sección lleva a lo mismo: cotizar el show por WhatsApp.",
    features: [
      "Agenda de próximas fechas",
      "Galería y videos en vivo",
      "Música en Spotify y YouTube",
    ],
    domain: "www.sonorainvasion.cl",
    tint: "#4a1712",
    accent: "#ff8a75",
  },
  {
    slug: "healmove",
    title: "Heal & Move",
    category: "Salud y reservas",
    description:
      "Sitio de kinesiología deportiva en Rancagua con agenda en línea. El paciente reserva con su RUT, sin crear una cuenta ni recordar una contraseña.",
    features: [
      "Reserva de horas en línea",
      "Confirmación por correo",
      "Acceso privado para el equipo",
    ],
    domain: "www.healmove.cl",
    tint: "#43331f",
    accent: "#f5c793",
  },
  {
    slug: "edifiqa",
    title: "Edifiqa",
    category: "Construcción",
    description:
      "Sitio corporativo para una constructora chilena. Muestra qué construye, explica cómo trabaja paso a paso y recibe solicitudes de cotización.",
    features: [
      "Formulario de cotización por tipo de obra",
      "Catálogo interactivo de servicios",
      "Portada con animación arquitectónica",
    ],
    domain: "www.edifiqa.cl",
    tint: "#2f4459",
    accent: "#e0b45a",
  },
];

export function PortfolioSection() {
  return (
    <section id="proyectos" className="section section--alt">
      <div className="container">
        <p className="section__eyebrow">Portafolio</p>
        <h2 className="section__title">Sitios que ya hemos creado</h2>
        <p className="section__desc">
          Tres negocios distintos, cada uno con un sitio hecho a su medida.
          Entra y recórrelos.
        </p>

        <div className="work-list">
          {PROJECTS.map((project) => (
            <article
              className="work"
              key={project.slug}
              style={
                {
                  "--work-tint": project.tint,
                  "--work-accent": project.accent,
                } as CSSProperties
              }
            >
              <div className="work__stage">
                <div className="work__browser">
                  <div className="work__bar" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                    <p>{project.domain}</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/img/portfolio/${project.slug}-desktop.jpg`}
                    alt={`Portada del sitio de ${project.title} en computador`}
                    width={1440}
                    height={900}
                    loading="lazy"
                  />
                </div>
                <div className="work__phone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/img/portfolio/${project.slug}-mobile.jpg`}
                    alt={`Portada del sitio de ${project.title} en celular`}
                    width={585}
                    height={1266}
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="work__body">
                <p className="work__category">{project.category}</p>
                <h3 className="work__title">{project.title}</h3>
                <p className="work__desc">{project.description}</p>
                <ul className="work__features">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  className="work__link"
                  href={`https://${project.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar el sitio de ${project.title} (se abre en otra pestaña)`}
                >
                  Visitar sitio <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
