import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { LegalPage } from "@/components/legal/legal-page";
import { SITE_URL, breadcrumbSchema, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Términos de uso",
  description:
    "Términos y condiciones de uso del sitio web mufin.cl. Propiedad intelectual, marcas registradas DTEx® y ParkingCash®, limitación de responsabilidad y ley aplicable.",
  alternates: { canonical: `${SITE_URL}/terminos` },
  robots: { index: true, follow: true },
};

const breadcrumb = breadcrumbSchema([
  { name: "Inicio", url: `${SITE_URL}/` },
  { name: "Términos de uso", url: `${SITE_URL}/terminos` },
]);

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <LegalPage
          eyebrow="Legal"
          title="Términos de uso del sitio"
          updatedAt="25 de mayo de 2026"
        >
          <p>
            Estos términos regulan el uso del sitio web{" "}
            <Link href="/">mufin.cl</Link> (en adelante, el «Sitio») operado por{" "}
            <strong>MUFIN SpA</strong>. Al acceder o utilizar el Sitio, declaras
            haber leído, entendido y aceptado estos términos.
          </p>
          <p>
            <strong>Importante:</strong> estos términos cubren únicamente el uso
            del Sitio como medio informativo corporativo. El uso de las
            plataformas <strong>DTEx®</strong> y <strong>ParkingCash®</strong>{" "}
            se rige por contratos específicos firmados entre MUFIN SpA y cada
            cliente o municipio.
          </p>

          <h2 id="titular">1. Titular del Sitio</h2>
          <ul>
            <li>
              <strong>Razón social:</strong> MUFIN SpA
            </li>
            <li>
              <strong>RUT:</strong> 77.135.262-6
            </li>
            <li>
              <strong>Giro:</strong> Desarrollo de software y plataformas
              tecnológicas
            </li>
            <li>
              <strong>Domicilio:</strong> Pedro de Valdivia 535, Oficina 1,
              Villarrica, Región de la Araucanía, Chile
            </li>
            <li>
              <strong>Email comercial:</strong>{" "}
              <a href="mailto:ventas@mufin.cl">ventas@mufin.cl</a>
            </li>
            <li>
              <strong>Teléfono:</strong> +56 9 7158 4901
            </li>
          </ul>

          <h2 id="objeto">2. Objeto del Sitio</h2>
          <p>
            El Sitio tiene por objeto presentar la propuesta corporativa de
            MUFIN SpA, describir sus plataformas y servicios, mostrar su
            infraestructura tecnológica, y poner a disposición un canal de
            contacto comercial. El Sitio <strong>no comercializa servicios al
            público en general por sí mismo</strong>: las relaciones
            comerciales con clientes, partners, adquirentes, PSP y
            municipalidades se formalizan mediante contratos firmados aparte.
          </p>

          <h2 id="aceptacion">3. Aceptación</h2>
          <p>
            El uso del Sitio implica la aceptación plena y sin reservas de
            estos términos. Si no estás de acuerdo, debes abstenerte de usar
            el Sitio.
          </p>

          <h2 id="pi">4. Propiedad intelectual e industrial</h2>
          <p>
            Todos los contenidos del Sitio —incluyendo textos, gráficos,
            ilustraciones, logos, íconos, código fuente, diseño visual y demás
            elementos— son propiedad de MUFIN SpA o de sus respectivos
            titulares, y están protegidos por la legislación chilena e
            internacional sobre propiedad intelectual e industrial.
          </p>
          <p>
            Las marcas <strong>«mufin»</strong>, <strong>«DTEx®»</strong> y{" "}
            <strong>«ParkingCash®»</strong> son marcas registradas de MUFIN
            SpA. Su uso por parte de terceros requiere autorización previa y
            por escrito.
          </p>
          <p>
            Las marcas, logos y nombres comerciales de terceros mencionados en
            el Sitio (por ejemplo, AWS, DigitalOcean, Ably, Migadu, TUU,
            Haulmer, Kushki, Sencillito®) son propiedad de sus respectivos
            titulares y se utilizan únicamente con fines identificativos.
          </p>

          <h2 id="uso">5. Uso permitido</h2>
          <p>Puedes acceder y navegar el Sitio para:</p>
          <ul>
            <li>Conocer las plataformas y servicios de MUFIN SpA.</li>
            <li>Contactar a MUFIN SpA a través del formulario disponible.</li>
            <li>
              Citar contenidos del Sitio para fines informativos, periodísticos
              o académicos, indicando siempre la fuente.
            </li>
          </ul>

          <h2 id="prohibido">6. Usos prohibidos</h2>
          <p>Te comprometes a no utilizar el Sitio para:</p>
          <ul>
            <li>
              Realizar actividades ilícitas, fraudulentas o que infrinjan
              derechos de terceros.
            </li>
            <li>
              Intentar acceder de forma no autorizada a áreas restringidas, a
              los sistemas o a la información de MUFIN SpA o de sus usuarios.
            </li>
            <li>
              Introducir virus, malware o cualquier elemento que pueda dañar el
              Sitio o la experiencia de otros usuarios.
            </li>
            <li>
              Recolectar datos del Sitio mediante medios automatizados
              (scraping, bots) sin autorización previa.
            </li>
            <li>
              Reproducir, distribuir o explotar comercialmente los contenidos
              sin autorización escrita.
            </li>
          </ul>

          <h2 id="responsabilidad">7. Limitación de responsabilidad</h2>
          <p>
            La información publicada en el Sitio se entrega «tal cual» y tiene
            carácter <strong>meramente informativo</strong>. MUFIN SpA pone su
            mejor esfuerzo para mantenerla actualizada y precisa, pero no
            garantiza la ausencia total de errores u omisiones.
          </p>
          <p>
            En la máxima medida permitida por la ley, MUFIN SpA no será
            responsable por daños indirectos, incidentales, especiales o
            consecuenciales derivados del uso o imposibilidad de uso del Sitio,
            ni por interrupciones del servicio causadas por mantenimiento,
            actualizaciones, fallas de proveedores de infraestructura o eventos
            de fuerza mayor.
          </p>

          <h2 id="enlaces">8. Enlaces a sitios de terceros</h2>
          <p>
            El Sitio puede contener enlaces a sitios web de terceros. MUFIN SpA
            no se hace responsable por el contenido, las prácticas de privacidad
            ni la disponibilidad de dichos sitios. El acceso a sitios de
            terceros se realiza bajo la responsabilidad del usuario.
          </p>

          <h2 id="privacidad">9. Privacidad y datos personales</h2>
          <p>
            El tratamiento de los datos personales que entregas a través del
            Sitio se rige por nuestra{" "}
            <Link href="/privacidad">Política de privacidad</Link>, que forma
            parte integrante de estos términos.
          </p>

          <h2 id="cambios">10. Modificaciones</h2>
          <p>
            MUFIN SpA podrá modificar estos términos en cualquier momento para
            adaptarlos a cambios legales, técnicos o comerciales. La versión
            vigente estará siempre publicada en esta URL, con la fecha de
            actualización indicada arriba. Te recomendamos revisarla
            periódicamente.
          </p>

          <h2 id="ley">11. Ley aplicable y jurisdicción</h2>
          <p>
            Estos términos se rigen por las leyes de la República de Chile.
            Cualquier controversia derivada del uso del Sitio será sometida a
            la jurisdicción de los Tribunales Ordinarios de Justicia con
            asiento en <strong>Villarrica, Región de la Araucanía</strong>.
          </p>

          <hr />
          <p className="text-sm">
            ¿Consultas sobre estos términos? Escríbenos a{" "}
            <a href="mailto:ventas@mufin.cl">ventas@mufin.cl</a>. Para asuntos
            de privacidad, contacta a{" "}
            <a href="mailto:contacto@mufin.dev">contacto@mufin.dev</a>.
          </p>
          <p className="text-sm text-muted-foreground">
            Ver también:{" "}
            <Link href="/privacidad">Política de privacidad</Link> ·{" "}
            <Link href="/changelog">Changelog</Link>.
          </p>
        </LegalPage>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumb)}
      />
    </>
  );
}
