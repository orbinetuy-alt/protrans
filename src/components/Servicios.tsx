import { Truck, Anchor, FileCheck, Radio } from "lucide-react";

const servicios = [
  {
    icon: Truck,
    titulo: "Transporte Internacional de Carga",
    descripcion:
      "Manejamos la logística completa de importación y exportación desde y hacia Bolivia, conectando con mercados clave en Sudamérica. Ya sea que tu carga inicie en un puerto o en una ubicación terrestre, nos encargamos de que llegue a su destino de manera rápida y segura.",
  },
  {
    icon: Anchor,
    titulo: "Operaciones Portuarias",
    descripcion:
      "Contamos con profesionales propios en los puertos del Pacífico, Atlántico y Río de la Plata, asegurando la correcta manipulación y tránsito de mercancías. Desde contenedores hasta grandes volúmenes de carga, garantizamos la máxima seguridad y eficiencia en cada movimiento.",
  },
  {
    icon: FileCheck,
    titulo: "Gestión Aduanera y Documentación",
    descripcion:
      "Nos ocupamos de todos los trámites aduaneros y la documentación necesaria para exportar e importar mercancías. Ya sea que se trate de transporte terrestre o de tránsito en puertos, aseguramos un proceso sin contratiempos.",
  },
  {
    icon: Radio,
    titulo: "Monitoreo de Cargas 24/7",
    descripcion:
      "Nuestro sistema de seguimiento en tiempo real asegura que siempre sepas dónde está tu carga, ya sea en tránsito por carretera o en proceso de despacho portuario. Esto te brinda la tranquilidad de tener visibilidad total en todo momento.",
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="bg-gray-light py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Encabezado */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-accent-dark mb-3">
            Servicios
          </span>
          <h2 className="font-heading text-5xl md:text-6xl font-extrabold uppercase text-navy leading-tight">
            Tecnología y Experiencia <br className="hidden md:block" />
            <span className="text-accent-dark">al servicio de la Logística</span>
          </h2>
          <div className="mt-5 w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Cuerpo: texto izquierda + cards derecha */}
        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Texto izquierda */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <p className="text-[#4B5563] text-base leading-relaxed">
              Ofrecemos servicios de transporte terrestre internacional tanto
              para la importación como la exportación de mercancías, cubriendo
              toda la región con operaciones en Bolivia, Paraguay, Brasil,
              Argentina, Chile, Perú y Uruguay.
            </p>
            <p className="text-[#4B5563] text-base leading-relaxed">
              Nuestra red incluye la gestión de cargas desde los principales
              puertos, así como la coordinación de fletes directos entre
              distintos países, garantizando un flujo logístico eficiente y
              seguro.
            </p>

            {/* Línea decorativa */}
            <div className="flex items-center gap-4 pt-2">
              <div className="w-12 h-1 bg-accent rounded-full" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-navy/40">
                Soluciones integrales
              </span>
            </div>

            {/* CTA */}
            <a
              href="#contacto"
              className="inline-block w-fit bg-navy text-white text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded hover:bg-navy-dark transition-colors duration-200"
            >
              Consultanos
            </a>
          </div>

          {/* Cards derecha */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
            {servicios.map((servicio, i) => {
              const Icon = servicio.icon;
              return (
                <div
                  key={i}
                  className="group bg-white rounded-sm p-7 border border-gray-100 hover:border-accent hover:shadow-lg transition-all duration-300 flex flex-col gap-5"
                >
                  {/* Ícono */}
                  <div className="w-12 h-12 rounded-sm bg-navy/5 group-hover:bg-accent/20 flex items-center justify-center transition-colors duration-300">
                    <Icon
                      size={22}
                      className="text-navy group-hover:text-navy transition-colors duration-300"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Número */}
                  <span className="text-xs font-bold tracking-widest text-accent-dark uppercase">
                    0{i + 1}
                  </span>

                  {/* Título */}
                  <h3 className="font-heading text-xl font-bold uppercase text-navy leading-tight">
                    {servicio.titulo}
                  </h3>

                  {/* Descripción */}
                  <p className="text-sm text-gray leading-relaxed">
                    {servicio.descripcion}
                  </p>

                  {/* Línea inferior animada */}
                  <div className="mt-auto pt-4 border-t border-gray-100 group-hover:border-accent/30 transition-colors duration-300">
                    <div className="w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-500 rounded-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
