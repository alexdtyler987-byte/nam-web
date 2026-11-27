import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import Logo from './Logo'
import PanelVisual from './PanelVisual'
import './Registro.css'

const REDIRECCION = `${window.location.origin}/cuenta-activada`

// Cuando el enlace falla (vencido o ya usado), Supabase lo indica en la dirección de la página.
function leerErrorDeEnlace() {
  const partes = [
    window.location.hash.replace(/^#/, ''),
    window.location.search.replace(/^\?/, ''),
  ]
  for (const parte of partes) {
    const params = new URLSearchParams(parte)
    if (params.get('error') || params.get('error_code')) return true
  }
  return false
}

const estiloIcono = {
  width: 56,
  height: 56,
  borderRadius: '50%',
  display: 'grid',
  placeItems: 'center',
}

function IconoOk() {
  return (
    <span
      style={{ ...estiloIcono, background: '#e8f5ee', color: 'var(--verde, #0f7b42)' }}
      aria-hidden="true"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  )
}

function IconoAviso() {
  return (
    <span style={{ ...estiloIcono, background: '#fff4e0', color: '#b26a00' }} aria-hidden="true">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 7v6" />
        <path d="M12 17h.01" />
      </svg>
    </span>
  )
}

// Página a la que llega la persona al abrir el enlace de confirmación del correo.
function CuentaActivada() {
  const [conError] = useState(leerErrorDeEnlace)
  const [estado, setEstado] = useState(conError ? 'error' : 'cargando') // cargando | activada | neutral | error
  const [correo, setCorreo] = useState('')
  const [correoReenvio, setCorreoReenvio] = useState('')
  const [reenvio, setReenvio] = useState({ enviando: false, ok: false, mensaje: '' })

  useEffect(() => {
    if (conError) return
    let cancelado = false

    async function revisar() {
      const { data } = await supabase.auth.getSession()
      if (cancelado) return

      const usuario = data.session?.user
      const confirmadoEn = usuario?.email_confirmed_at
        ? new Date(usuario.email_confirmed_at).getTime()
        : 0
      const reciente = Math.abs(Date.now() - confirmadoEn) < 15 * 60 * 1000

      if (usuario && reciente) {
        setCorreo(usuario.email ?? '')
        setEstado('activada')
        // Al confirmar, Supabase inicia sesión solo. Se cierra para que entren con sus datos.
        await supabase.auth.signOut({ scope: 'local' })
      } else {
        setEstado('neutral')
      }
    }

    revisar()

    return () => {
      cancelado = true
    }
  }, [conError])

  async function reenviar(event) {
    event.preventDefault()
    const correoLimpio = correoReenvio.trim()
    if (!correoLimpio) {
      setReenvio({ enviando: false, ok: false, mensaje: 'Escribe tu correo.' })
      return
    }

    setReenvio({ enviando: true, ok: false, mensaje: '' })
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: correoLimpio,
      options: { emailRedirectTo: REDIRECCION },
    })

    setReenvio(
      error
        ? {
            enviando: false,
            ok: false,
            mensaje: 'No se pudo enviar el enlace. Espera un minuto e inténtalo de nuevo.',
          }
        : {
            enviando: false,
            ok: true,
            mensaje: `Enviamos un enlace nuevo a ${correoLimpio}. Revisa también tu carpeta de spam.`,
          },
    )
  }

  return (
    <main className="registro">
      <section className="registro-formulario">
        <div className="registro-card" aria-live="polite">
          <Logo ancho={200} className="registro-logo" />

          {estado === 'cargando' ? (
            <p className="registro-subtitulo" aria-busy="true">
              Verificando tu cuenta…
            </p>
          ) : null}

          {estado === 'activada' ? (
            <>
              <IconoOk />
              <h1 className="registro-titulo">¡Tu cuenta está activada!</h1>
              <p className="registro-subtitulo">
                {correo ? (
                  <>
                    El correo <strong>{correo}</strong> ya quedó confirmado.{' '}
                  </>
                ) : null}
                Ahora inicia sesión con tu correo y la contraseña que creaste al registrarte.
              </p>
              <Link className="registro-boton registro-boton-enlace" to="/login">
                Iniciar sesión
              </Link>
            </>
          ) : null}

          {estado === 'neutral' ? (
            <>
              <h1 className="registro-titulo">Inicia sesión</h1>
              <p className="registro-subtitulo">
                Si ya confirmaste tu correo, entra con tu correo y tu contraseña.
              </p>
              <Link className="registro-boton registro-boton-enlace" to="/login">
                Iniciar sesión
              </Link>
              <p className="registro-subtitulo">
                ¿Aún no tienes cuenta? <Link to="/">Regístrate</Link>
              </p>
            </>
          ) : null}

          {estado === 'error' ? (
            <>
              <IconoAviso />
              <h1 className="registro-titulo">Este enlace ya no es válido</h1>
              <p className="registro-subtitulo">
                El enlace venció o ya se usó. Si ya confirmaste tu correo antes, solo inicia
                sesión. Si no, pide un enlace nuevo aquí.
              </p>

              <form className="registro-card" style={{ gap: 12 }} onSubmit={reenviar} noValidate>
                <label className="registro-campo">
                  Correo con el que te registraste
                  <input
                    type="email"
                    autoComplete="email"
                    value={correoReenvio}
                    onChange={(e) => setCorreoReenvio(e.target.value)}
                    disabled={reenvio.enviando}
                  />
                </label>
                {reenvio.mensaje ? (
                  <p
                    className={reenvio.ok ? 'aviso-guardado' : 'registro-error'}
                    role={reenvio.ok ? 'status' : 'alert'}
                  >
                    {reenvio.mensaje}
                  </p>
                ) : null}
                <button className="registro-boton" type="submit" disabled={reenvio.enviando}>
                  {reenvio.enviando ? 'Enviando…' : 'Enviar un enlace nuevo'}
                </button>
              </form>

              <Link className="registro-boton registro-boton-enlace" to="/login">
                Ir a iniciar sesión
              </Link>
            </>
          ) : null}
        </div>
      </section>

      <PanelVisual />
    </main>
  )
}

export default CuentaActivada