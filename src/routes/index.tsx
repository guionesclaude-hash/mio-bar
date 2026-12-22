import { createFileRoute } from "@tanstack/react-router";
import { useRef, type PointerEvent } from "react";

import empanadas from "@/assets/empanadas.jpg.asset.json";
import medialuna from "@/assets/medialuna.png.asset.json";
import milanesa from "@/assets/milanesa-papas.jpg.asset.json";
import logo from "@/assets/mio-bar-logo.jpg.asset.json";
import postre from "@/assets/torta-rogel.jpg.asset.json";
import tostadas from "@/assets/tostadas-mermelada.jpg.asset.json";
import { Revelar } from "@/components/Revelar";
import { cafeteria, formatoPrecio, menuDelDia, type BloqueCarta } from "@/data/menu";

const TITULO = "Mío Bar — Cafetería y restobar en Monserrat, CABA";
const DESCRIPCION =
  "Mío Bar en San José 516, Monserrat: cafetería y restobar con el sello de Plaza Mayor, desayunos, almuerzos, postres y consumo en el lugar.";
const WHATSAPP = "https://wa.me/5491167592104";
const MAPS = "https://maps.google.com/?q=9JP7%2B4M+San+Jos%C3%A9+516+Buenos+Aires";
const INSTAGRAM = "https://www.instagram.com/miobarok/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRIPCION },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRIPCION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SECCIONES = [
  { href: "#sobre-nosotros", texto: "Sobre nosotros" },
  { href: "#carta", texto: "Carta" },
  { href: "#resenas", texto: "Reseñas" },
  { href: "#info-practica", texto: "Horarios" },
  { href: "#mapa", texto: "Cómo llegar" },
];

const RESENAS = [
  {
    autor: "Sandra (Local Guide)",
    texto:
      "Destaca la atención de las chicas, las facturas imponentes cargadas de crema y dulce, y el café muy rico.",
  },
  {
    autor: "Mat Monteiro (Local Guide)",
    texto:
      "Lo define como “el mejor restobar de Monserrat, a precio que todos queremos pagar”, con carta acotada pero completa y personal amable.",
  },
  {
    autor: "Lucila Zuccotti (Local Guide)",
    texto:
      "Resalta el local hermoso y agradable, excelente atención, café con leche y medialuna de grasa con jamón y queso.",
  },
];

const GALERIA = [
  { src: tostadas.url, alt: "Tostadas con mermeladas caseras en Mío Bar", pie: "Tostadas con mermeladas" },
  { src: milanesa.url, alt: "Milanesa con papas y limón en Mío Bar", pie: "Milanesa con papas" },
  { src: empanadas.url, alt: "Empanadas de carne abiertas en Mío Bar", pie: "Empanadas" },
  { src: postre.url, alt: "Porción de torta con merengue y dulce de leche en Mío Bar", pie: "Postres de vitrina" },
];

function Bloque({ bloque, oscuro = false }: { bloque: BloqueCarta; oscuro?: boolean }) {
  return (
    <article
      className={
        oscuro
          ? "rounded-2xl border border-gold/30 bg-ink-soft p-5"
          : "rounded-2xl border border-border bg-card p-5 shadow-[0_8px_24px_oklch(0.15_0.006_70/0.05)]"
      }
    >
      <h3 className={`text-[1.2rem] font-bold ${oscuro ? "text-gold" : "text-secondary"}`}>
        {bloque.titulo}
      </h3>
      {bloque.nota ? (
        <p className={`mt-0.5 text-sm italic ${oscuro ? "text-cream-dim" : "text-muted-foreground"}`}>
          {bloque.nota}
        </p>
      ) : null}
      <ul className="mt-3 space-y-2">
        {bloque.items.map((item) => (
          <li key={item.nombre}>
            <div className="flex items-baseline gap-2">
              <span className="min-w-0">{item.nombre}</span>
              {item.precio !== undefined ? (
                <>
                  <span
                    aria-hidden="true"
                    className={`min-w-4 flex-1 translate-y-[-3px] border-b border-dotted ${oscuro ? "border-gold/40" : "border-foreground/30"}`}
                  />
                  <span className="shrink-0 font-bold tabular-nums">{formatoPrecio(item.precio)}</span>
                </>
              ) : null}
            </div>
            {item.detalle ? (
              <p className={`text-sm leading-snug ${oscuro ? "text-cream-dim" : "text-muted-foreground"}`}>
                {item.detalle}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Index() {
  const medialunaRef = useRef<HTMLDivElement>(null);

  const moverMedialuna = (e: PointerEvent<HTMLElement>) => {
    const wrap = medialunaRef.current;
    if (!wrap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    wrap.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;
  };
  const soltarMedialuna = () => {
    if (medialunaRef.current) medialunaRef.current.style.transform = "";
  };

  return (
    <>
      <header className="sticky top-0 z-60 border-b border-gold/35 bg-ink/95 text-cream backdrop-blur-md">
        <div className="contenedor flex min-h-[70px] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2">
          <a href="#inicio" className="inline-flex min-h-11 items-center gap-2.5 font-bold text-cream">
            <span className="grid size-11 place-items-center overflow-hidden rounded-xl border border-gold/60 bg-ink">
              <img
                src={logo.url}
                alt="Logo de Mío Bar con la firma de Plaza Mayor"
                width={44}
                height={44}
                className="size-full object-cover"
              />
            </span>
            <span>Mío Bar</span>
          </a>
          <nav
            aria-label="Secciones de Mío Bar"
            className="order-3 -mx-1 flex w-full items-center gap-0.5 overflow-x-auto md:order-none md:mx-0 md:w-auto"
          >
            {SECCIONES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3 py-2 text-[0.9rem] font-semibold text-cream hover:bg-gold/20"
              >
                {s.texto}
              </a>
            ))}
          </nav>
          <a
            className="btn bg-whatsapp text-white hover:bg-whatsapp-hover"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main id="inicio">
        <section
          className="relative grid min-h-[82svh] items-center overflow-hidden bg-ink py-[clamp(3rem,7vw,5.5rem)] text-cream"
          onPointerMove={moverMedialuna}
          onPointerLeave={soltarMedialuna}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center opacity-10">
            <img src={logo.url} alt="" className="aspect-square w-[min(560px,85vw)] object-contain blur-[1.5px]" />
          </div>

          <div className="contenedor relative z-2 grid items-center gap-9 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex rounded-full border border-gold/55 bg-gold/15 px-3.5 py-1.5 text-[0.88rem] font-bold text-gold-soft">
                Monserrat · Con el sello de Plaza Mayor
              </span>
              <h1 className="my-4 text-[clamp(2.1rem,4.8vw,3.55rem)] leading-[1.09] font-bold">
                Cafetería y restobar de barrio, para sentarte como en tu casa.
              </h1>
              <p className="mb-7 max-w-[54ch] text-[1.08rem] text-cream-dim">
                Venite a desayunar, almorzar o merendar en San José 516. Buena mesa, ambiente relajado y el
                respaldo de una historia familiar de Monserrat.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <a
                  className="btn bg-whatsapp text-white hover:bg-whatsapp-hover"
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedí por WhatsApp
                </a>
                <a className="btn bg-gold text-ink" href="#mapa">
                  Cómo llegar
                </a>
              </div>
            </div>

            <div className="grid min-h-[320px] place-items-center">
              <div
                ref={medialunaRef}
                className="w-[min(340px,76vw)] transition-transform duration-[360ms] ease-suave"
              >
                <img
                  src={medialuna.url}
                  alt="Medialuna de manteca recién horneada de Mío Bar"
                  width={720}
                  height={615}
                  className="medialuna-flota block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <Revelar id="sobre-nosotros">
          <div className="contenedor">
            <h2 className="mb-2.5 text-[clamp(1.7rem,3.4vw,2.45rem)] font-bold">Sobre nosotros</h2>
            <div className="grid gap-4 rounded-3xl border border-l-[6px] border-border border-l-gold bg-card p-[clamp(1.5rem,3.8vw,2.4rem)] shadow-soft">
              <p className="text-[1.08rem]">
                Mío Bar nació a la vuelta de <strong>Plaza Mayor</strong> —el restaurante con más de cuatro
                décadas en Monserrat, en el cruce de Venezuela y San José, famoso por su pan dulce y su historia
                familiar con raíces calabresas—. Lo administra <strong>Joaquín</strong>, hijo de{" "}
                <strong>Federico</strong>, y su logo lleva la firma de la casa madre para que sepas exactamente
                qué vas a encontrar.
              </p>
              <p className="text-muted-foreground">
                Según Google, el ambiente es a la moda, agradable, informal y relajado: ideal para desayunar,
                compartir en familia o trabajar con una laptop. Entre sus puntos más celebrados están el buen
                café y los deliciosos postres.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Buen café", "Deliciosos postres", "Apto para laptop", "Consumo en el lugar"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-[0.88rem] font-bold"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Revelar>

        <Revelar id="carta">
          <div className="contenedor">
            <h2 className="mb-2.5 text-[clamp(1.7rem,3.4vw,2.45rem)] font-bold">Carta</h2>
            <p className="mb-8 max-w-[65ch] text-muted-foreground">
              Desayunos, meriendas, almuerzos y postres. Todo para disfrutar en el salón.
            </p>

            <div className="grid gap-[1.15rem] sm:grid-cols-2 lg:grid-cols-3">
              {cafeteria.map((b) => (
                <Bloque key={b.titulo} bloque={b} />
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-ink p-[clamp(1.25rem,3.5vw,2.25rem)] text-cream">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-[0.88rem] font-bold tracking-wide text-gold uppercase">
                    Menú del mediodía
                  </span>
                  <h3 className="text-[clamp(1.5rem,3vw,2.1rem)] font-bold">Elegí la opción que más te guste</h3>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {menuDelDia.precios.map((p) => (
                    <li key={p.etiqueta} className="rounded-2xl border border-gold/45 bg-gold/10 px-4 py-2">
                      <span className="block text-sm text-cream-dim">{p.etiqueta}</span>
                      <span className="font-serif text-[1.35rem] font-bold text-gold tabular-nums">
                        {formatoPrecio(p.precio)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 grid gap-[1.15rem] sm:grid-cols-2">
                {menuDelDia.bloques.map((b) => (
                  <Bloque key={b.titulo} bloque={b} oscuro />
                ))}
              </div>
            </div>

            <p role="note" className="mt-5 rounded-2xl bg-secondary px-5 py-4 font-semibold text-secondary-foreground">
              Los precios pueden cambiar: confirmá la carta vigente en el local o por WhatsApp.
            </p>
          </div>
        </Revelar>

        <Revelar id="resenas">
          <div className="contenedor">
            <h2 className="mb-2.5 text-[clamp(1.7rem,3.4vw,2.45rem)] font-bold">
              Reseñas · 4,8 sobre 5 (+50 reseñas)
            </h2>
            <p className="mb-8 max-w-[65ch] text-muted-foreground">
              Temas más repetidos en Google: medialunas (4), facturas (3), dulces (3) y ambiente (2).
            </p>
            <div className="grid gap-[1.15rem] md:grid-cols-3">
              {RESENAS.map((r) => (
                <article key={r.autor} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
                  <strong>{r.autor}</strong>
                  <p>{r.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </Revelar>

        <Revelar id="info-practica">
          <div className="contenedor">
            <h2 className="mb-5 text-[clamp(1.7rem,3.4vw,2.45rem)] font-bold">Información práctica</h2>
            <div className="grid items-start gap-6 md:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                  <table aria-label="Horarios de Mío Bar" className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-muted">
                        <th className="px-4 py-3">Día</th>
                        <th className="px-4 py-3">Horario</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Lunes a viernes", "9:00 – 18:00"],
                        ["Sábado", "Cerrado"],
                        ["Domingo", "Cerrado"],
                      ].map(([dia, horario]) => (
                        <tr key={dia} className="border-t border-border">
                          <td className="px-4 py-3">{dia}</td>
                          <td className="px-4 py-3">{horario}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2.5 text-[0.88rem] text-muted-foreground">
                  Aviso: el viernes 25 de diciembre (Navidad) figura con horario normal en Google, con aviso de
                  que podría cambiar.
                </p>
              </div>

              <div className="grid gap-2 rounded-2xl border border-border bg-card p-5 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2">
                <div>
                  <strong>Dirección:</strong> San José 516, C1095 CABA (Monserrat)
                </div>
                <div>
                  <strong>Plus Code:</strong> 9JP7+4M
                </div>
                <div>
                  <strong>Teléfono:</strong> <a href="tel:01167592104">011 6759-2104</a>
                </div>
                <div>
                  <strong>WhatsApp:</strong>{" "}
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    +54 9 11 6759-2104
                  </a>
                </div>
                <div>
                  <strong>Instagram:</strong>{" "}
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                    @miobarok
                  </a>
                </div>
                <div>
                  <strong>Precio por persona:</strong> $10.000–20.000 (16 personas en Google)
                </div>
                <div>
                  <strong>Pagos:</strong> NFC y tarjetas de crédito y débito
                </div>
                <div>
                  <strong>Servicios:</strong> Consumo en el lugar, bar y sanitario
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {GALERIA.map((g) => (
                <figure key={g.src} className="relative overflow-hidden rounded-2xl bg-ink">
                  <img src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-4 pt-10 pb-3 font-serif font-bold text-cream">
                    {g.pie}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Revelar>

        <Revelar id="mapa">
          <div className="contenedor">
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <h2 className="mb-1 text-[clamp(1.7rem,3.4vw,2.45rem)] font-bold">San José 516 · Monserrat</h2>
                  <p className="text-muted-foreground">A la vuelta de Plaza Mayor · Plus Code 9JP7+4M</p>
                </div>
                <a
                  className="btn border-primary bg-card text-primary"
                  href={MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir en Google Maps
                </a>
              </div>
              <iframe
                title="Mapa de Mío Bar en San José 516, Monserrat"
                src="https://www.google.com/maps?q=San+Jos%C3%A9+516,+C1095+Buenos+Aires&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[340px] w-full border-0 border-t border-border"
              />
            </div>
          </div>
        </Revelar>
      </main>

      <footer className="border-t-[3px] border-gold bg-ink py-10 text-cream">
        <div className="contenedor flex flex-wrap items-center justify-between gap-4">
          <div>
            <strong>Mío Bar</strong> · San José 516, C1095 CABA · Tel. 011 6759-2104
          </div>
          <div className="flex flex-wrap gap-4 [&_a]:font-semibold [&_a]:text-gold [&_a]:hover:underline">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              @miobarok
            </a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
