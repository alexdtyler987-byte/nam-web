import { Link } from 'react-router-dom'

// Pega aquí el enlace de tu formulario de opinión (por ejemplo, de Google Forms).
// Mientras esté vacío, el enlace "Enviar opinión" no se muestra.
const URL_OPINION = ''

const estiloAviso = {
  margin: '0 0 16px',
  padding: '10px 14px',
  borderRadius: 'var(--radio, 12px)',
  background: '#e8f5ee',
  color: 'var(--verde, #0f7b42)',
  fontSize: '0.88rem',
  lineHeight: 1.45,
}

const estiloEnlace = { color: 'inherit', fontWeight: 700 }

function AvisoBeta() {
  return (
    <p role="note" style={estiloAviso}>
      <strong>Beta de prueba:</strong> usa pacientes ficticios. No ingreses datos de pacientes
      reales.{' '}
      <Link to="/privacidad" target="_blank" rel="noopener noreferrer" style={estiloEnlace}>
        Política de privacidad
      </Link>
      {URL_OPINION ? (
        <>
          {' · '}
          <a href={URL_OPINION} target="_blank" rel="noopener noreferrer" style={estiloEnlace}>
            Enviar opinión
          </a>
        </>
      ) : null}
    </p>
  )
}

export default AvisoBeta