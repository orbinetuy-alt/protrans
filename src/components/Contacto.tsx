"use client";

import { Phone, Mail, MapPin } from "lucide-react";

const infoCards = [
  {
    icon: Phone,
    titulo: "Teléfono",
    lineas: ["(+591) 75328787"],
    href: "tel:+59175328787",
  },
  {
    icon: Mail,
    titulo: "Email",
    lineas: ["info@protrans.bo"],
    href: "mailto:info@protrans.bo",
  },
  {
    icon: MapPin,
    titulo: "Dirección",
    lineas: ["Calle Choreti esquina Villamontes.", "Barrio Braniff - Zona Santos Dumont"],
    href: null,
  },
];

export default function Contacto() {
  return (
    <section id="contacto" className="bg-gray-light py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Encabezado */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-accent-dark mb-3">
            Contactanos
          </span>
          <h2 className="font-heading text-5xl md:text-6xl font-extrabold uppercase text-navy leading-tight">
            Hablemos y hagamos <br className="hidden md:block" />
            <span className="text-accent-dark">crecer tu negocio</span>
          </h2>
          <p className="mt-6 text-[#4B5563] text-base leading-relaxed max-w-xl">
            Estamos listos para escucharte. Contáctanos hoy y descubrí cómo
            Protrans puede simplificar tu logística internacional.
          </p>
          <div className="mt-5 w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Layout: formulario + cards */}
        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* Formulario */}
          <form
            className="lg:col-span-3 bg-white rounded-sm p-8 md:p-10 flex flex-col gap-6 shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            {/* Fila nombre + empresa */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold tracking-[0.15em] uppercase text-navy">
                  Nombre *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre completo"
                  className="bg-gray-light border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy placeholder:text-gray focus:outline-none focus:border-accent transition-colors duration-200"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold tracking-[0.15em] uppercase text-navy">
                  Empresa <span className="text-gray font-normal normal-case tracking-normal">(opcional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Nombre de tu empresa"
                  className="bg-gray-light border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy placeholder:text-gray focus:outline-none focus:border-accent transition-colors duration-200"
                />
              </div>
            </div>

            {/* Fila email + teléfono */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold tracking-[0.15em] uppercase text-navy">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="bg-gray-light border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy placeholder:text-gray focus:outline-none focus:border-accent transition-colors duration-200"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold tracking-[0.15em] uppercase text-navy">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+591 ..."
                  className="bg-gray-light border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy placeholder:text-gray focus:outline-none focus:border-accent transition-colors duration-200"
                />
              </div>
            </div>

            {/* Mensaje */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold tracking-[0.15em] uppercase text-navy">
                Mensaje *
              </label>
              <textarea
                required
                rows={5}
                placeholder="Contanos sobre tu necesidad de transporte..."
                className="bg-gray-light border border-gray-200 rounded-sm px-4 py-3 text-sm text-navy placeholder:text-gray focus:outline-none focus:border-accent transition-colors duration-200 resize-none"
              />
            </div>

            {/* Botón enviar */}
            <button
              type="submit"
              className="w-fit bg-navy text-white text-sm font-bold uppercase tracking-widest px-10 py-3.5 rounded hover:bg-navy-dark transition-colors duration-200"
            >
              Enviar mensaje
            </button>
          </form>

          {/* Cards de contacto */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              const inner = (
                <div
                  key={i}
                  className="group bg-white rounded-sm p-7 border border-transparent hover:border-accent hover:shadow-lg transition-all duration-300 flex items-start gap-5"
                >
                  {/* Ícono */}
                  <div className="shrink-0 w-12 h-12 rounded-sm bg-navy/5 group-hover:bg-accent/20 flex items-center justify-center transition-colors duration-300">
                    <Icon size={20} className="text-navy" strokeWidth={1.5} />
                  </div>

                  {/* Texto */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-accent-dark">
                      {card.titulo}
                    </span>
                    {card.lineas.map((linea, j) => (
                      <span key={j} className="text-sm font-semibold text-navy leading-snug">
                        {linea}
                      </span>
                    ))}
                  </div>
                </div>
              );

              return card.href ? (
                <a key={i} href={card.href} className="block">
                  {inner}
                </a>
              ) : (
                <div key={i}>{inner}</div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
