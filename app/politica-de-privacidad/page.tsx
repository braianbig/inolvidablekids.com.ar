import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Política de privacidad (Inolvidable Kids)",
  description: "Cuidamos tus datos. Conocé cómo los usamos y cómo pedir su corrección o eliminación. Inolvidable Kids es una marca registrada ante el INPI.",
};

export default function Privacidad() {
  return <LegalShell title="Política de privacidad">
    <article className="legal-card legal-article">
      <p className="legal-updated">Última actualización: 17 de diciembre de 2026</p>
      <section><h2>1. Responsable de los datos</h2>
        <p>El responsable de la base y del tratamiento de los datos personales es <strong>Braian Omar Bigalke</strong>, titular de <strong>Inolvidable Kids</strong>, CUIT <strong>20-45390506-4</strong>, con domicilio en <strong>Avenida Uruguay, Lote 23° Secc. 3°, Colonia Alberdi, Misiones, Argentina</strong>.</p>
        <p>Inolvidable Kids es una marca registrada ante el <strong>Instituto Nacional de la Propiedad Industrial (INPI)</strong> por resolución n.º 4009229.</p>
        <p>Para consultas de privacidad o para ejercer tus derechos, podés escribir a <a href="mailto:inolvidablekids@gmail.com">inolvidablekids@gmail.com</a> o comunicarte por WhatsApp al <a href="tel:+543755639300">3755639300</a>.</p>
      </section>
      <section><h2>2. Datos que recopilamos</h2>
        <p>En el formulario de consulta recopilamos los datos que ingresás: <strong>nombre y apellido de la persona adulta, número de WhatsApp, correo electrónico (si lo ingresás), juegos o combo elegido, fecha y hora del evento, duración solicitada y ubicación exacta del evento</strong>, expresada mediante coordenadas y un enlace de mapa. También registramos un código de consulta, la fecha de envío y si aceptaste voluntariamente recibir promociones.</p>
        <p>Para organizar la atención podemos agregar datos internos vinculados con la consulta, como localidad, origen del contacto, estado de la gestión, próximo seguimiento y observaciones. Si luego contratás el servicio, también podemos conservar mensajes, datos de facturación, comprobantes de pago, información del traslado y registros de cambios, cancelaciones, devoluciones o reclamos.</p>
        <p>Si elegís <strong>“Usar mi ubicación actual”</strong>, el navegador te pedirá permiso antes de acceder al GPS. También podés marcar el lugar manualmente en el mapa. La página usa almacenamiento temporal de la sesión para evitar envíos duplicados y mostrarte la confirmación. Como medida contra abusos, el sistema puede generar temporalmente una referencia técnica no directamente legible a partir de la conexión.</p>
        <p>Los campos indicados como obligatorios son necesarios para identificar la solicitud, comprobar disponibilidad, cotizar el traslado y responderte. La autorización para promociones es <strong>opcional</strong> y no condiciona la consulta ni la contratación.</p>
        <p><strong>No solicitamos datos médicos ni diagnósticos.</strong> Si nos comunicás una cancelación por enfermedad, utilizaremos esa información únicamente para atender tu solicitud.</p>
      </section>
      <section><h2>3. Finalidades del uso</h2>
        <ul><li>Responder consultas y preparar cotizaciones.</li><li>Comprobar disponibilidad y coordinar contrataciones.</li><li>Calcular y organizar el traslado, la instalación y el retiro.</li><li>Comunicarnos sobre el servicio, sus cambios o cancelaciones.</li><li>Recibir pagos, emitir comprobantes y cumplir obligaciones legales.</li><li>Atender reclamos y solicitudes de arrepentimiento, baja o ejercicio de derechos sobre datos personales.</li><li>Mantener la seguridad y el funcionamiento técnico del sitio.</li></ul>
        <p>Los datos necesarios para atender la consulta o cumplir una contratación se utilizan con esa finalidad. Solo enviaremos novedades o promociones cuando hayas marcado voluntariamente la opción correspondiente. No vendemos ni alquilamos datos personales.</p>
      </section>
      <section><h2>4. Almacenamiento y destinatarios</h2>
        <p>Las consultas se almacenan en la infraestructura de <strong>Cloudflare</strong> y se copian a una planilla privada de <strong>Google Sheets</strong> para su administración y seguimiento. Según la función que utilices, también intervienen <strong>Google Calendar</strong> para mostrar disponibilidad, <strong>OpenStreetMap</strong> y los componentes del mapa para elegir una ubicación, <strong>Google Maps</strong> para abrir el enlace del lugar, y <strong>WhatsApp</strong> cuando decidís continuar la conversación.</p>
        <p>Estos proveedores pueden procesar información técnica o alojar datos en otros países conforme a sus propias condiciones y políticas. Compartimos únicamente la información necesaria para operar la función utilizada, prestar el servicio, cumplir obligaciones legales o proteger nuestros derechos. También podremos comunicar datos a autoridades cuando exista una obligación legal válida.</p>
      </section>
      <section><h2>5. Plazo de conservación</h2>
        <p>Conservamos los datos durante el tiempo razonablemente necesario para responder la consulta, hacer su seguimiento, gestionar la contratación, prestar el servicio y atender reclamos. Los datos vinculados con facturas, pagos u otras obligaciones se mantienen durante los plazos exigidos por las normas fiscales, contables y legales.</p>
        <p>Los datos usados para promociones se conservarán hasta que retires tu autorización o solicites su eliminación, salvo que debamos mantener algún dato mínimo para registrar y respetar tu decisión de no recibir nuevos mensajes.</p>
      </section>
      <section><h2>6. Seguridad</h2>
        <p>Adoptaremos medidas razonables para evitar el acceso, la pérdida, la modificación o la divulgación no autorizada de los datos que gestionamos. Limitaremos su uso a las personas que necesiten intervenir en la atención de la consulta, la prestación del servicio o la administración del emprendimiento.</p>
      </section>
      <section><h2>7. Acceso, corrección y eliminación</h2>
        <p>Podés pedir gratuitamente el <strong>acceso, rectificación, actualización, confidencialidad o supresión</strong> de tus datos escribiendo a <a href="mailto:inolvidablekids@gmail.com">inolvidablekids@gmail.com</a>. Para localizar la información, indicá tu nombre, dato de contacto y, si lo tenés, el código de consulta. Podremos verificar razonablemente tu identidad para no entregar ni eliminar datos de otra persona.</p>
        <p>El pedido de acceso será respondido dentro de los plazos legales. Los pedidos de rectificación, actualización o supresión se atenderán dentro de un máximo de <strong>cinco días hábiles</strong>, cuando correspondan. La eliminación puede estar limitada si existe una obligación legal de conservar documentación, si es necesaria para ejercer derechos o si pudiera afectar derechos legítimos de terceros.</p>
        <p>Si considerás que tu solicitud no fue atendida, podés presentar un reclamo ante la <a href="https://www.argentina.gob.ar/aaip/datospersonales/derechos" target="_blank" rel="noopener noreferrer"><strong>Agencia de Acceso a la Información Pública</strong></a>, autoridad de control de la Ley 25.326.</p>
      </section>
      <section><h2>8. Baja de promociones</h2>
        <p>Podés retirar en cualquier momento tu autorización para recibir promociones, sin afectar una consulta o contratación. Respondé <strong>“BAJA”</strong> al mensaje recibido, escribinos por WhatsApp o enviá un correo a <a href="mailto:inolvidablekids@gmail.com?subject=Baja%20de%20promociones">inolvidablekids@gmail.com</a> con el asunto <strong>“Baja de promociones”</strong>. Dejaremos de usar tus datos para publicidad y gestionaremos la supresión de esa lista dentro del plazo legal.</p>
        <p>La baja de promociones, la eliminación de datos personales y la <a href="/baja-de-servicio">baja de una contratación</a> son solicitudes diferentes. Podés realizar una o varias de ellas según lo que necesites.</p>
      </section>
      <section><h2>9. Datos y fotos de niños</h2>
        <p>La contratación y las consultas deben ser realizadas por una persona adulta. No pedimos a los niños que completen formularios ni que nos envíen datos personales.</p>
        <p>No publicaremos fotografías identificables de niños o familias como material promocional sin la autorización correspondiente de sus responsables.</p>
      </section>
      <section><h2>10. Cambios en esta política</h2>
        <p>Si modificamos la forma en que tratamos los datos, actualizaremos esta política e indicaremos la fecha de la nueva versión. Si el cambio requiere un consentimiento adicional, lo solicitaremos antes de utilizar los datos para esa nueva finalidad.</p>
      </section>
    </article>
  </LegalShell>;
}
