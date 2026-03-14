import Image from "next/image";
import { Truck, Banknote, HeadphonesIcon, TrendingUp } from "lucide-react";

const beneficios = [
  {
    icon: Truck,
    titulo: "Carga constante",
    descripcion: "Siempre tendrás rutas asignadas y trabajo garantizado.",
  },
  {
    icon: Banknote,
    titulo: "Pagos puntuales y competitivos",
    descripcion:
      "Nos aseguramos de que recibas lo justo por tu trabajo, sin retrasos ni complicaciones.",
  },
  {
    icon: HeadphonesIcon,
    titulo: "Soporte integral",
    descripcion:
      "Te brindamos asistencia continua, desde el inicio del viaje hasta la entrega final.",
  },
  {
    icon: TrendingUp,
    titulo: "Oportunidades de crecimiento",
    descripcion:
      "Ser parte de nuestra flota fidelizada significa estabilidad y proyección a largo plazo.",
  },
];

export default function Unite() {
  return (
    <section id="unite" className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Encabezado */}
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-accent-dark mb-3">
            Unite
          </span>
          <h2 className="font-heading text-5xl md:text-6xl font-extrabold uppercase text-navy leading-tight max-w-3xl">
            Sé parte de una empresa <br className="hidden md:block" />
            <span className="text-accent-dark">en contínua expansión</span>
          </h2>
          <div className="mt-5 w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Potenciá tu negocio + bloque de 3 columnas */}
        <div className="mb-16">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-navy border border-navy/30 px-4 py-1.5 rounded-sm mb-8">
            Potenciá tu negocio
          </span>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">

            {/* Texto */}
            <div className="bg-gray-light rounded-sm p-8 flex items-center">
              <p className="text-[#4B5563] text-base leading-relaxed">
                Buscamos a transportistas comprometidos que quieran formar parte
                de nuestro equipo.
                <br />
                <br />
                Si tienes experiencia en transporte internacional y buscas
                estabilidad, oportunidades de crecimiento y un entorno de
                trabajo profesional, somos tu mejor opción.
              </p>
            </div>

            {/* Imagen 1 */}
            <div className="group/img relative rounded-sm overflow-hidden min-h-64">
              <Image
                src="/unite1.jpg"
                alt="Transportistas Protrans Bolivia"
                fill
                className="object-cover object-center transition-transform duration-500 ease-in-out group-hover/img:scale-105"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover/img:bg-navy/20 transition-colors duration-500" />
            </div>

            {/* Imagen 2 */}
            <div className="group/img relative rounded-sm overflow-hidden min-h-64">
              <Image
                src="/unite2.jpg"
                alt="Flota Protrans Bolivia"
                fill
                className="object-cover object-center transition-transform duration-500 ease-in-out group-hover/img:scale-105"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover/img:bg-navy/20 transition-colors duration-500" />
            </div>

          </div>
        </div>

        {/* Subtítulo beneficios */}
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-navy/50">
            Nuestros beneficios para transportistas incluyen:
          </p>
          <div className="mt-3 w-10 h-px bg-accent" />
        </div>

        {/* Cards de beneficios */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {beneficios.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="group bg-gray-light rounded-sm p-7 border border-transparent hover:border-accent hover:shadow-lg transition-all duration-300 flex flex-col gap-5"
              >
                {/* Ícono */}
                <div className="w-12 h-12 rounded-sm bg-navy/5 group-hover:bg-accent/20 flex items-center justify-center transition-colors duration-300">
                  <Icon
                    size={22}
                    className="text-navy"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Número */}
                <span className="text-xs font-bold tracking-widest text-accent-dark uppercase">
                  0{i + 1}
                </span>

                {/* Título */}
                <h3 className="font-heading text-xl font-bold uppercase text-navy leading-tight">
                  {b.titulo}
                </h3>

                {/* Descripción */}
                <p className="text-sm text-gray leading-relaxed">
                  {b.descripcion}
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
    </section>
  );
}
