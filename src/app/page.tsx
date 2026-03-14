import Hero from "@/components/Hero";
import Somos from "@/components/Somos";
import Servicios from "@/components/Servicios";
import Unite from "@/components/Unite";
import Contacto from "@/components/Contacto";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Protrans Bolivia",
  description:
    "Empresa de transporte terrestre internacional especializada en importación y exportación de mercancías desde y hacia Bolivia.",
  url: "https://protrans.bo",
  telephone: "+59175328787",
  email: "info@protrans.bo",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Choreti esquina Villamontes, Barrio Braniff",
    addressLocality: "Santos Dumont",
    addressCountry: "BO",
  },
  areaServed: ["Bolivia", "Argentina", "Brasil", "Chile", "Paraguay", "Perú", "Uruguay"],
  serviceType: "Transporte Internacional de Carga",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
        <Somos />
        <Servicios />
        <Unite />
        <Contacto />
      </main>
    </>
  );
}
