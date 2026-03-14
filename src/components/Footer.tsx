import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Quiénes somos", href: "#somos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Unite", href: "#unite" },
  { label: "Contacto", href: "#contacto" },
];

const paises = [
  "Bolivia", "Paraguay", "Brasil", "Argentina", "Chile", "Perú", "Uruguay",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">

      {/* Imagen de fondo */}
      <Image
        src="/footer.png"
        alt="Protrans Bolivia footer"
        fill
        className="object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-navy/90" />

      {/* Contenido */}
      <div className="relative z-10">

        {/* Cuerpo principal */}
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

          {/* Columna 1: logos */}
          <div className="flex flex-col gap-6 items-start">
            <Image
              src="/logo.png"
              alt="Protrans Bolivia"
              width={160}
              height={48}
              className="h-12 w-auto object-contain"
            />
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Soluciones integrales de transporte internacional desde y hacia
              Bolivia.
            </p>
            {/* Logo autorización comercio */}
            <div className="mt-2">
              <Image
                src="/footer2.gif"
                alt="Autorización comercial"
                width={120}
                height={60}
                className="h-14 w-auto object-contain opacity-80"
                unoptimized
              />
            </div>
          </div>

          {/* Columna 2: navegación */}
          <div className="flex flex-col gap-5">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark">
              Navegación
            </span>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white/70 text-sm hover:text-accent transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Columna 3: países */}
          <div className="flex flex-col gap-5">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark">
              Países de operación
            </span>
            <div className="flex flex-wrap gap-2">
              {paises.map((pais) => (
                <span
                  key={pais}
                  className="text-xs text-white/60 border border-white/15 px-3 py-1 rounded-sm"
                >
                  {pais}
                </span>
              ))}
            </div>
            <div className="mt-2 flex flex-col gap-1">
              <span className="text-white/70 text-sm">info@protrans.bo</span>
              <span className="text-white/70 text-sm">(+591) 75328787</span>
            </div>
          </div>

        </div>

        {/* Barra inferior */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} Protrans Bolivia. Todos los derechos reservados.
            </p>
            <p className="text-white/30 text-xs">
              Transporte internacional de carga
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
