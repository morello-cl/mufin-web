import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { LegalPage } from "@/components/legal/legal-page";
import { SITE_URL, breadcrumbSchema, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo MUFIN SpA recolecta, usa y protege tus datos personales. Conforme a la Ley 19.628 y la Ley 21.719 de protección de datos personales de Chile.",
  alternates: { canonical: `${SITE_URL}/privacidad` },
  robots: { index: true, follow: true },
};

const breadcrumb = breadcrumbSchema([
  { name: "Inicio", url: `${SITE_URL}/` },
  { name: "Política de privacidad", url: `${SITE_URL}/privacidad` },
]);

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <LegalPage
          eyebrow="Legal"
          title="Política de privacidad"
          updatedAt="25 de mayo de 2026"
        >
          <p>
            En <strong>MUFIN SpA</strong> respetamos tu privacidad y tratamos tus
            datos personales con responsabilidad. Esta política explica qué datos
            recolectamos a través de <Link href="/">mufin.cl</Link>, con qué
            finalidad los usamos, durante cuánto tiempo los conservamos y qué
            derechos puedes ejercer sobre ellos.
          </p>

          <h2 id="responsable">1. Responsable del tratamiento</h2>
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
              <strong>Email para asuntos de privacidad:</strong>{" "}
              <a href="mailto:contacto@mufin.dev">contacto@mufin.dev</a>
            </li>
          </ul>

          <h2 id="datos-que-recolectamos">2. Datos que recolectamos</h2>
          <p>
            Solo recolectamos los datos estrictamente necesarios para responder a
            tus consultas y operar el sitio web.
          </p>
          <h3>2.1 Datos que tú nos entregas</h3>
          <p>
            Cuando completas el formulario de contacto, te pedimos: nombre,
            empresa u organización, correo electrónico, teléfono (opcional),
            tema de la consulta y el contenido del mensaje. Estos datos los
            entregas de forma voluntaria.
          </p>
          <h3>2.2 Datos técnicos</h3>
          <p>
            Nuestros proveedores de infraestructura registran datos técnicos
            mínimos para mantener el sitio funcionando y seguro: dirección IP,
            tipo de navegador, sistema operativo, fecha y hora de la solicitud.
            Estos datos se conservan en registros de actividad operacional, no
            se cruzan con tu identidad y se eliminan en plazos cortos.
          </p>
          <h3>2.3 Cookies y tecnologías similares</h3>
          <p>
            Actualmente <strong>no utilizamos cookies de seguimiento ni
            herramientas de analítica de terceros</strong> en este sitio. Si en
            el futuro decidimos incorporarlas, actualizaremos esta política y, si
            corresponde, solicitaremos tu consentimiento previo.
          </p>

          <h2 id="finalidad">3. Finalidad del tratamiento</h2>
          <ul>
            <li>Responder a las consultas comerciales o técnicas que nos envíes.</li>
            <li>Coordinar reuniones, demos y propuestas comerciales.</li>
            <li>
              Operar, mantener y mejorar el sitio web, garantizar su seguridad y
              prevenir abuso.
            </li>
            <li>
              Cumplir con obligaciones legales y regulatorias aplicables a MUFIN
              SpA en su calidad de empresa chilena.
            </li>
          </ul>
          <p>
            <strong>No vendemos, alquilamos ni compartimos tus datos para
            marketing de terceros.</strong>
          </p>

          <h2 id="base-legal">4. Base legal</h2>
          <p>
            El tratamiento se basa en tu <strong>consentimiento informado</strong>{" "}
            al enviar el formulario de contacto, y en el <strong>interés
            legítimo</strong> de MUFIN SpA para operar el sitio y proteger su
            infraestructura. Cumplimos con la Ley N.º 19.628 sobre Protección de
            la Vida Privada y aplicamos los principios de la Ley N.º 21.719 sobre
            protección y tratamiento de datos personales.
          </p>

          <h2 id="plazos">5. Conservación de los datos</h2>
          <ul>
            <li>
              <strong>Datos del formulario:</strong> los conservamos por el
              tiempo necesario para responder y dar seguimiento a la consulta, y
              hasta por 24 meses adicionales con fines comerciales, salvo que
              solicites su eliminación antes.
            </li>
            <li>
              <strong>Registros técnicos:</strong> se conservan por períodos
              breves de operación (típicamente menos de 90 días), y por períodos
              mayores únicamente cuando es necesario para investigar incidentes
              de seguridad.
            </li>
          </ul>

          <h2 id="terceros">6. Encargados y transferencias internacionales</h2>
          <p>
            Para operar el sitio y procesar el formulario, utilizamos
            proveedores de infraestructura tecnológica de confianza que actúan
            como <em>encargados de tratamiento</em>:
          </p>
          <ul>
            <li>
              <strong>Amazon Web Services (AWS)</strong> y{" "}
              <strong>DigitalOcean</strong> — infraestructura de cómputo y
              almacenamiento.
            </li>
            <li>
              <strong>Resend</strong> — envío del correo electrónico generado
              por el formulario de contacto.
            </li>
            <li>
              <strong>Ably</strong> — mensajería en tiempo real para algunos
              servicios operacionales.
            </li>
            <li>
              <strong>Migadu</strong> — proveedor de correo electrónico
              corporativo.
            </li>
          </ul>
          <p>
            Algunos de estos proveedores pueden procesar datos fuera de Chile.
            Exigimos a todos ellos contar con medidas de seguridad y privacidad
            adecuadas, y suscribimos los acuerdos de tratamiento de datos
            correspondientes.
          </p>

          <h2 id="seguridad">7. Medidas de seguridad</h2>
          <p>
            Aplicamos controles técnicos y organizativos razonables para proteger
            tus datos contra acceso no autorizado, pérdida, alteración o
            divulgación: cifrado en tránsito (TLS), control de acceso por rol,
            gestión de secretos, monitoreo y respaldos. Estamos avanzando hacia
            la certificación PCI DSS y aplicamos mejores prácticas del sector
            fintech.
          </p>

          <h2 id="derechos">8. Tus derechos</h2>
          <p>
            Conforme a la legislación chilena, en cualquier momento puedes
            ejercer los siguientes derechos sobre tus datos personales:
          </p>
          <ul>
            <li>
              <strong>Acceso:</strong> saber qué datos tuyos tenemos y cómo los
              usamos.
            </li>
            <li>
              <strong>Rectificación:</strong> corregir datos inexactos o
              desactualizados.
            </li>
            <li>
              <strong>Cancelación o supresión:</strong> solicitar la eliminación
              de tus datos cuando ya no sean necesarios.
            </li>
            <li>
              <strong>Oposición:</strong> oponerte al tratamiento por motivos
              legítimos.
            </li>
            <li>
              <strong>Portabilidad:</strong> recibir tus datos en un formato
              estructurado y de uso común, cuando técnicamente sea posible.
            </li>
            <li>
              <strong>Retiro del consentimiento:</strong> en cualquier momento,
              sin afectar la legalidad del tratamiento previo.
            </li>
          </ul>
          <p>
            Para ejercer cualquiera de estos derechos, escríbenos a{" "}
            <a href="mailto:contacto@mufin.dev">contacto@mufin.dev</a>{" "}
            identificándote como titular del dato. Responderemos en un plazo
            máximo de <strong>15 días hábiles</strong>.
          </p>

          <h2 id="menores">9. Menores de edad</h2>
          <p>
            Este sitio está dirigido a empresas, municipalidades y profesionales.
            No recolectamos a sabiendas datos de menores de edad. Si crees que
            un menor nos entregó datos personales, escríbenos para eliminarlos.
          </p>

          <h2 id="cambios">10. Cambios a esta política</h2>
          <p>
            Podemos actualizar esta política para reflejar cambios legales,
            técnicos o de negocio. Publicaremos la versión vigente en esta
            misma URL e indicaremos siempre la fecha de la última actualización
            arriba.
          </p>

          <h2 id="ley">11. Ley aplicable</h2>
          <p>
            Esta política se rige por las leyes de la República de Chile. Para
            cualquier controversia relacionada con el tratamiento de tus datos,
            las partes se someten a la jurisdicción de los Tribunales Ordinarios
            de Justicia con asiento en Villarrica, Región de la Araucanía, sin
            perjuicio de los derechos que te asisten ante la autoridad de
            control competente.
          </p>

          <hr />
          <p className="text-sm">
            ¿Dudas sobre privacidad? Escríbenos a{" "}
            <a href="mailto:contacto@mufin.dev">contacto@mufin.dev</a>. Para
            consultas comerciales, usa{" "}
            <a href="mailto:ventas@mufin.cl">ventas@mufin.cl</a> o el{" "}
            <Link href="/#contacto">formulario de contacto</Link>.
          </p>
          <p className="text-sm text-muted-foreground">
            Ver también:{" "}
            <Link href="/terminos">Términos de uso</Link> ·{" "}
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
