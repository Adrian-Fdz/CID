import { Link } from 'react-router-dom'
import { CONTACT } from './contact'
import './privacy.css'

// Estructura del Aviso de Privacidad integral (Ley Federal de Protección de Datos Personales en Posesión de los Particulares).
// Los textos marcados con <Todo> son datos que CID debe completar; el aviso final debe revisarlo su área legal.
function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="privacy-todo">{children}</mark>
}

export default function PrivacyPage() {
  return <section className="privacy">
    <div className="container privacy-layout">
      <header className="privacy-head">
        <span className="section-tag"><i />LEGAL</span>
        <h1>Aviso de <em>privacidad.</em></h1>
        <p>Última actualización: <Todo>FECHA DE PUBLICACIÓN</Todo></p>
      </header>

      <div className="privacy-body">
        <h2>1. Responsable</h2>
        <p><Todo>RAZÓN SOCIAL</Todo> (“CID Consultores”), con domicilio en <Todo>DOMICILIO COMPLETO</Todo>, es responsable del tratamiento de los datos personales que nos proporcionas a través de este sitio.</p>

        <h2>2. Datos que recabamos</h2>
        <p>Cuando nos escribes mediante el formulario de contacto, recabamos:</p>
        <ul>
          <li>Datos de identificación y contacto: nombre, empresa, correo electrónico y teléfono o WhatsApp.</li>
          <li>Datos de tu solicitud: servicio de interés, industria, plazo, medio de contacto preferido y el mensaje que nos envías.</li>
        </ul>
        <p>No solicitamos datos personales sensibles. Te pedimos no incluirlos en tu mensaje.</p>

        <h2>3. Finalidades</h2>
        <p>Usamos tus datos para las siguientes finalidades, necesarias para atender tu solicitud:</p>
        <ul>
          <li>Responder tu consulta y contactarte por el medio que prefieras.</li>
          <li>Preparar y enviarte una propuesta o cotización.</li>
          <li>Dar seguimiento a la relación comercial que derive de tu solicitud.</li>
        </ul>
        <p>Actualmente no usamos tus datos para finalidades secundarias como envío de publicidad. <Todo>Si CID decide hacerlo, describirlas aquí y ofrecer un medio para negarse.</Todo></p>

        <h2>4. Proveedores y transferencias</h2>
        <p>Para operar el sitio y recibir tus mensajes nos apoyamos en proveedores tecnológicos que tratan los datos por cuenta nuestra y bajo nuestras instrucciones, como el servicio de alojamiento web y el de envío de correo electrónico.</p>
        <p>No vendemos ni transferimos tus datos personales a terceros sin tu consentimiento, salvo en los casos previstos por la ley.</p>

        <h2>5. Derechos ARCO y revocación del consentimiento</h2>
        <p>Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su tratamiento (derechos ARCO), así como revocar tu consentimiento o limitar el uso de tus datos.</p>
        <p>Para hacerlo, escríbenos a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> indicando:</p>
        <ul>
          <li>Tu nombre y un medio para comunicarte la respuesta.</li>
          <li>Un documento que acredite tu identidad o, en su caso, la de tu representante.</li>
          <li>La descripción clara del derecho que deseas ejercer y de los datos involucrados.</li>
        </ul>
        <p>Responderemos dentro de los plazos que establece la ley. <Todo>Confirmar el correo o departamento responsable de atender estas solicitudes.</Todo></p>

        <h2>6. Cookies y tecnologías similares</h2>
        <p>Este sitio no utiliza cookies de rastreo ni de publicidad. Solo puede guardar en tu navegador preferencias técnicas necesarias para su funcionamiento. <Todo>Actualizar esta sección si se agregan herramientas de analítica con cookies.</Todo></p>

        <h2>7. Cambios a este aviso</h2>
        <p>Podemos actualizar este aviso para reflejar cambios legales o en nuestros servicios. La versión vigente siempre estará publicada en esta página.</p>

        <p className="privacy-back"><Link to="/">Volver al inicio</Link></p>
      </div>
    </div>
  </section>
}
