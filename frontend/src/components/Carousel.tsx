"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const escenas = [
  {
    imagen: "Moto5.jpg",
    alt: "Motociclista recorriendo una carretera entre montañas",
    etiqueta: "VIVE EL CAMINO",
    titulo: (
      <>
        Tu próxima historia
        <br />
        empieza sobre
        <br />
        dos ruedas.
      </>
    ),
    texto:
      "Elige la moto que va contigo. Nosotros ponemos la pasión por el camino.",
  },
  {
    imagen: "Moto4.jpg",
    alt: "Motocicleta deportiva tomando una curva",
    etiqueta: "PRECISIÓN EN CADA CURVA",
    titulo: (
      <>
        Diseñada para
        <br />
        sentir cada
        <br />
        kilómetro.
      </>
    ),
    texto:
      "Descubre el carácter de nuestras deportivas y encuentra tu conexión con el asfalto.",
  },
  {
    imagen: "Moto6.jpeg",
    alt: "Motocicletas listas para una aventura",
    etiqueta: "SAL DE LO CONOCIDO",
    titulo: (
      <>
        El horizonte
        <br />
        es solo
        <br />
        el comienzo.
      </>
    ),
    texto: "Abre espacio para una nueva aventura. Hay mucho más por descubrir.",
  },
];

export function Carousel() {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(true);
  const [interactuando, setInteractuando] = useState(false);
  const contenedor = useRef<HTMLElement>(null);
  useEffect(() => {
    const preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const actualizar = () => setPausado(preferencia.matches);
    actualizar();
    preferencia.addEventListener("change", actualizar);
    return () => preferencia.removeEventListener("change", actualizar);
  }, []);
  useEffect(() => {
    if (pausado || interactuando) return;
    // Un temporizador por ciclo evita acumular transiciones al cambiar la escena.
    const timer = window.setTimeout(() => {
      if (!document.hidden)
        setIndice((actual) => (actual + 1) % escenas.length);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [pausado, interactuando, indice]);
  return (
    <section
      ref={contenedor}
      className="carousel"
      aria-label="Descubre MetalCyclse"
      aria-roledescription="carrusel"
      onPointerEnter={() => setInteractuando(true)}
      onPointerLeave={() => setInteractuando(false)}
      onFocus={() => setInteractuando(true)}
      onBlur={(evento) =>
        setInteractuando(
          contenedor.current?.contains(evento.relatedTarget) ?? false,
        )
      }
    >
      {escenas.map((escena, posicion) => (
        <div
          key={escena.imagen}
          className="slide"
          hidden={posicion !== indice}
          role="group"
          aria-label={posicion + 1 + " de 3"}
        >
          <Image
            className="slide-photo"
            src={"/assets/" + escena.imagen}
            alt={escena.alt}
            fill
            unoptimized
            priority={posicion === 0}
          />
          <div className="slide-shade" />
          <div className="hero-copy">
            <p className="eyebrow">{escena.etiqueta}</p>
            {posicion === 0 ? (
              <h1>{escena.titulo}</h1>
            ) : (
              <h2>{escena.titulo}</h2>
            )}
            <p>{escena.texto}</p>
            <Link className="primary" href="/catalogo">
              Explorar motocicletas
            </Link>
          </div>
        </div>
      ))}
      <div className="carousel-controls">
        <div className="slide-picker" aria-label="Elegir diapositiva">
          {escenas.map((escena, posicion) => (
            <button
              key={escena.imagen}
              className={posicion === indice ? "selected" : ""}
              aria-label={"Ver escena " + (posicion + 1)}
              aria-pressed={posicion === indice}
              onClick={() => setIndice(posicion)}
            />
          ))}
        </div>
        <div className="carousel-actions">
          <span>{String(indice + 1).padStart(2, "0")} / 03</span>
          <button
            aria-label="Diapositiva anterior"
            onClick={() => setIndice((indice + 2) % 3)}
          >
            ‹
          </button>
          <button
            aria-label="Diapositiva siguiente"
            onClick={() => setIndice((indice + 1) % 3)}
          >
            ›
          </button>
          <button aria-pressed={pausado} onClick={() => setPausado(!pausado)}>
            {pausado ? "Reproducir" : "Pausar"}
          </button>
        </div>
      </div>
    </section>
  );
}
