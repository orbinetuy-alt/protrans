import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-150 flex items-center justify-center overflow-hidden">

      {/* Imagen de fondo */}
      <Image
        src="/hero.png"
        alt="Protrans Bolivia - Transporte de cargas internacional"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Overlay azul marino con gradiente */}
      <div className="absolute inset-0 bg-linear-to-r from-navy/90 via-navy/70 to-navy/30" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl flex flex-col gap-6">

          {/* Etiqueta superior */}
          <span className="inline-block w-fit text-xs font-semibold tracking-[0.25em] uppercase text-accent border border-accent/50 px-4 py-1.5 rounded-sm">
            Bienvenidos a Protrans
          </span>

          {/* Frase principal */}
          <h1
            className="font-heading text-6xl md:text-7xl lg:text-8xl font-extrabold uppercase text-white leading-none tracking-tight"
          >
            Bolivia <br />
            <span className="text-accent">al Mundo</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-lg">
            Moviendo sus negocios con confianza, experiencia y seguridad.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#servicios"
              className="inline-block bg-accent text-navy text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded hover:bg-accent-dark transition-colors duration-200"
            >
              Nuestros Servicios
            </a>
            <a
              href="#contacto"
              className="inline-block border-2 border-white text-white text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded hover:bg-white hover:text-navy transition-colors duration-200"
            >
              Contactanos
            </a>
          </div>
        </div>
      </div>

      {/* Indicador scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-white/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-bounce" />
        </div>
      </div>

    </section>
  );
}
