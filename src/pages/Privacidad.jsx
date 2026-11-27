import { Link } from 'react-router-dom'
import Logo from './Logo'
import './Privacidad.css'

const CORREO = 'alexdtyler987@gmail.com'

function Privacidad() {
  return (
    <main className="privacidad">
      <article className="privacidad-contenido">
        <Logo ancho={160} className="privacidad-logo" />

        <h1>Política de Privacidad de ÑAM (versión beta)</h1>
        <p className="privacidad-version">
          Versión 1.0 · Vigente desde el 26 de noviembre de 2026
        </p>

        <section className="privacidad-resumen" aria-labelledby="resumen">
          <h2 id="resumen">En resumen</h2>
          <ul>
            <li>
              Te pedimos pocos datos: los necesarios para crear tu cuenta y saber
              quiénes se interesan en ÑAM.
            </li>
            <li>
              Usamos tus datos solo para darte acceso a la beta, validar la
              problemática que ÑAM busca resolver y recoger tu opinión.
            </li>
            <li>No vendemos tus datos ni los cedemos a terceros para publicidad.</li>
            <li>
              Puedes pedir en cualquier momento que los consultemos, corrijamos o
              eliminemos.
            </li>
            <li>
              La beta es solo para pruebas: no ingreses datos de pacientes reales.
            </li>
          </ul>
        </section>

        <h2>1. Quién es el responsable de tus datos</h2>
        <p>
          ÑAM es un proyecto estudiantil que busca conectar a nutricionistas con sus
          pacientes mediante un ecosistema digital formado por una página web y una
          aplicación móvil.
        </p>
        <p>El titular del banco de datos personales es:</p>
        <ul>
          <li>
            <strong>Nombre:</strong> Alexis Antony Quispe Cuenca (persona natural)
          </li>
          <li>
            <strong>Domicilio:</strong> Lima, Perú
          </li>
          <li>
            <strong>Correo para consultas y derechos sobre tus datos:</strong>{' '}
            <a href={`mailto:${CORREO}`}>{CORREO}</a>
          </li>
        </ul>
        <p>
          Este banco de datos está inscrito en el Registro Nacional de Protección de
          Datos Personales con la denominación <strong>PROSPECTO DE CLIENTES</strong>{' '}
          y el código <strong>PN-2026-635</strong> (constancia de inscripción
          INS-2026-7587, del 26 de noviembre de 2026).
        </p>

        <h2>2. Qué datos recopilamos</h2>
        <p>
          <strong>Obligatorios</strong> para crear tu cuenta:
        </p>
        <ul>
          <li>Nombre completo</li>
          <li>Correo electrónico</li>
          <li>Contraseña (se guarda cifrada; el equipo de ÑAM no puede verla)</li>
          <li>País</li>
          <li>Forma en que ejerces: independiente o en una institución o empresa</li>
        </ul>
        <p>
          <strong>Opcionales</strong> (puedes dejarlos en blanco):
        </p>
        <ul>
          <li>Institución o empresa donde trabajas</li>
          <li>Número de WhatsApp</li>
        </ul>
        <p>
          <strong>Registrados automáticamente:</strong>
        </p>
        <ul>
          <li>Fecha y hora de tu registro</li>
          <li>Fecha y versión de esta política que aceptaste</li>
          <li>
            Datos técnicos básicos de conexión (como la dirección IP) que nuestros
            proveedores registran por seguridad
          </li>
        </ul>
        <p>No te pedimos DNI ni otro documento de identidad.</p>

        <h2>3. Para qué usamos tus datos</h2>
        <ol>
          <li>Crear y administrar tu cuenta y darte acceso a la beta.</li>
          <li>
            Comunicarnos contigo sobre tu cuenta y la beta (por ejemplo, el correo
            de confirmación y avisos importantes).
          </li>
          <li>
            Validar la problemática que ÑAM busca resolver y recoger tu opinión para
            mejorar el producto y hacer cambios. Para esto podremos escribirte al
            correo o, si lo indicaste, a tu WhatsApp.
          </li>
          <li>
            Conocer de forma general quiénes se interesan en ÑAM (por ejemplo,
            cuántas personas son independientes y cuántas trabajan en
            instituciones), sin identificarte en los resultados.
          </li>
        </ol>
        <p>No usamos tus datos para enviar publicidad de terceros ni los vendemos.</p>

        <h2>4. Consentimiento</h2>
        <p>
          Tratamos tus datos con tu consentimiento, que nos das al marcar la casilla
          de aceptación al registrarte. Puedes retirarlo en cualquier momento
          escribiendo al correo indicado en el punto 1; hacerlo no afecta el
          tratamiento realizado antes de retirarlo.
        </p>
        <p>
          Si no entregas los datos obligatorios, no podremos crear tu cuenta. Si no
          entregas los opcionales, tu acceso a la beta no cambia.
        </p>

        <h2>5. Con quién compartimos tus datos</h2>
        <p>
          No cedemos tus datos a terceros, salvo que una norma o una autoridad
          competente lo exija.
        </p>
        <p>
          Para que la beta funcione usamos proveedores que tratan datos por encargo
          nuestro:
        </p>
        <ul>
          <li>
            <strong>Supabase:</strong> base de datos y autenticación de usuarios.
          </li>
          <li>
            <strong>Vercel:</strong> alojamiento de la página web.
          </li>
          <li>
            <strong>Brevo:</strong> envío de correos del sistema, como el de
            confirmación de cuenta.
          </li>
        </ul>
        <p>
          Estos proveedores pueden almacenar o procesar información en servidores
          ubicados fuera del Perú.
        </p>

        <h2>6. Cuánto tiempo guardamos tus datos</h2>
        <p>
          Guardamos tus datos mientras dure la beta y hasta 12 meses después de su
          cierre, o hasta que pidas su eliminación, lo que ocurra primero. Cuando se
          cumpla el plazo, los eliminaremos o los anonimizaremos.
        </p>

        <h2>7. Cómo protegemos tus datos</h2>
        <p>
          Aplicamos medidas razonables de seguridad: las conexiones a la web son
          cifradas, las contraseñas se almacenan cifradas y el acceso a la lista de
          personas registradas está restringido al equipo responsable de ÑAM.
        </p>

        <h2>8. Datos de pacientes durante la beta</h2>
        <p>
          La beta es un entorno de prueba. <strong>No ingreses datos de pacientes
          reales</strong> (nombres, DNI, medidas, fotos ni historia clínica). Si
          quieres probar el sistema, usa pacientes ficticios. Si detectamos datos de
          pacientes reales, podremos eliminarlos.
        </p>

        <h2>9. Tus derechos</h2>
        <p>
          Puedes ejercer en cualquier momento tus derechos de{' '}
          <strong>acceso, rectificación, cancelación y oposición</strong>, y retirar
          tu consentimiento. Para hacerlo, escribe a{' '}
          <a href={`mailto:${CORREO}`}>{CORREO}</a> indicando:
        </p>
        <ul>
          <li>tu nombre completo y el correo con el que te registraste;</li>
          <li>el derecho que quieres ejercer;</li>
          <li>una descripción clara de los datos a los que se refiere tu solicitud;</li>
          <li>un medio para verificar tu identidad y uno para enviarte la respuesta.</li>
        </ul>
        <p>
          Responderemos dentro de los plazos que establece el Reglamento de la Ley
          N.° 29733.
        </p>
        <p>
          Si consideras que no atendimos tu solicitud, puedes presentar un reclamo
          ante la Autoridad Nacional de Protección de Datos Personales, en la Mesa
          de Partes del Ministerio de Justicia y Derechos Humanos (Calle Scipión
          Llona 350, Miraflores, Lima) o en su mesa de partes virtual:{' '}
          <a
            href="https://sgd.minjus.gob.pe/sgd-virtual"
            target="_blank"
            rel="noopener noreferrer"
          >
            sgd.minjus.gob.pe/sgd-virtual
          </a>
        </p>

        <h2>10. Personas menores de edad</h2>
        <p>
          ÑAM está dirigida a personas mayores de edad. No recopilamos de forma
          intencional datos de menores.
        </p>

        <h2>11. Cambios en esta política</h2>
        <p>
          Si modificamos esta política, publicaremos la nueva versión en esta misma
          página con su fecha. Si el cambio altera la finalidad del tratamiento,
          volveremos a pedir tu consentimiento.
        </p>

        <h2>12. Normas aplicables</h2>
        <p>
          Esta política se rige por la Ley N.° 29733, Ley de Protección de Datos
          Personales, y su Reglamento, aprobado por el Decreto Supremo N.°
          016-2024-JUS.
        </p>

        <p className="privacidad-pie">
          <Link to="/login">Volver a ÑAM</Link>
        </p>
      </article>
    </main>
  )
}

export default Privacidad