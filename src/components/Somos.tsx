import Image from "next/image";

const paises = [
  "Bolivia", "Paraguay", "Brasil", "Argentina", "Chile", "Perú", "Uruguay",
];

export default function Somos() {
  return (
    <section id="somos" className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Encabezado */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-accent-dark mb-3">
            Quiénes somos
          </span>
          <h2 className="font-heading text-5xl md:text-6xl font-extrabold uppercase text-navy leading-tight">
            Más de una década <br className="hidden md:block" />
            <span className="text-accent-dark">moviendo Bolivia</span>
          </h2>
          <div className="mt-5 w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Texto + países */}
        <div className="grid md:grid-cols-2 gap-12 items-start mb-20">

          {/* Párrafos */}
          <div className="flex flex-col gap-6 text-[#4B5563] text-base leading-relaxed">
            <p>
              Somos una empresa de transporte terrestre internacional que ofrece
              soluciones completas para la importación y exportación de
              mercancías desde y hacia Bolivia.
            </p>
            <p>
              Nuestro equipo de profesionales, con experiencia adquirida en
              destacadas empresas de carga internacional, ofrece un servicio
              eficiente, seguro e innovador, que abarca desde la carga en
              puertos clave hasta la entrega final en Bolivia y otros destinos
              internacionales.
            </p>
            <p>
              Operamos en Bolivia, Paraguay, Brasil, Argentina, Chile, Perú y
              Uruguay, y contamos con profesionales propios en los principales
              puertos, garantizando la eficiencia y seguridad en el tránsito de
              mercancías y contenedores.
            </p>
          </div>

          {/* Países de operación */}
          <div className="flex flex-col gap-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-navy/50">
              Países donde operamos
            </p>
            <div className="flex flex-wrap gap-3">
              {paises.map((pais) => (
                <span
                  key={pais}
                  className="flex items-center gap-2 bg-gray-light text-navy text-sm font-semibold px-4 py-2 rounded-sm border-l-4 border-accent"
                >
                  {pais}
                </span>
              ))}
            </div>

            {/* Stat destacado */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-navy rounded-sm p-6 flex flex-col gap-1">
                <span className="font-heading text-4xl font-extrabold text-accent">7</span>
                <span className="text-white/70 text-sm">Países de operación</span>
              </div>
              <div className="bg-navy rounded-sm p-6 flex flex-col gap-1">
                <span className="font-heading text-4xl font-extrabold text-accent">100%</span>
                <span className="text-white/70 text-sm">Profesionales propios en puertos clave</span>
              </div>
            </div>
          </div>
        </div>

        {/* Imagen del camión */}
        <div className="relative w-full rounded-sm overflow-hidden aspect-video md:aspect-21/7">
          <Image
            src="/camion.png"
            alt="Flota de camiones Protrans Bolivia"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-t from-navy/60 to-transparent" />
          <div className="absolute bottom-6 left-8">
            <p className="font-heading text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
              Nuestra flota, su confianza
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
