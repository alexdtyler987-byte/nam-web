import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Logo from "./Logo";
import PanelVisual from "./PanelVisual";
import "./Registro.css";

const VERSION_POLITICA = "1.0";

const PAISES = [
  "Perú",
  "Argentina",
  "Bolivia",
  "Chile",
  "Colombia",
  "Ecuador",
  "España",
  "México",
  "Venezuela",
  "Otro",
];

function Registro() {
  const navigate = useNavigate();
  const [nombreCompleto, setNombreCompleto] = useState("");
  const [email, setEmail] = useState("");
  const [pais, setPais] = useState("Perú");
  const [tipoEjercicio, setTipoEjercicio] = useState("");
  const [institucion, setInstitucion] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [aceptaPolitica, setAceptaPolitica] = useState(false);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [correoEnviadoA, setCorreoEnviadoA] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const nombre = nombreCompleto.trim();
    const correo = email.trim();
    const telefono = whatsapp.trim();

    if (!nombre) {
      setError("El nombre completo es obligatorio.");
      return;
    }

    if (!correo) {
      setError("El correo electrónico es obligatorio.");
      return;
    }

    if (!tipoEjercicio) {
      setError(
        "Indica si ejerces de forma independiente o en una institución.",
      );
      return;
    }

    if (telefono && !/^\+?[\d\s-]{7,20}$/.test(telefono)) {
      setError(
        "El WhatsApp solo puede tener números, espacios y un + al inicio.",
      );
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (!aceptaPolitica) {
      setError("Para crear tu cuenta debes aceptar la Política de Privacidad.");
      return;
    }

    setEnviando(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: correo,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/cuenta-activada`,
          data: {
            nombre,
            role: "nutricionista",
            pais,
            tipo_ejercicio: tipoEjercicio,
            institucion:
              tipoEjercicio === "institucion" ? institucion.trim() : "",
            whatsapp: telefono,
            acepto_politica: true,
            version_politica: VERSION_POLITICA,
          },
        },
      });

      if (signUpError) {
        setError(mensajeDeError(signUpError.message));
        return;
      }

      // Con la confirmación por correo activa, Supabase no avisa si el correo ya existe:
      // devuelve un usuario sin identidades.
      if (
        data.user &&
        data.user.identities &&
        data.user.identities.length === 0
      ) {
        setError("Este correo ya está registrado.");
        return;
      }

      // Si hay sesión, la confirmación por correo está desactivada: entra directo.
      if (data.session) {
        navigate("/panel");
        return;
      }

      setCorreoEnviadoA(correo);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo completar el registro. Inténtalo de nuevo.",
      );
    } finally {
      setEnviando(false);
    }
  }

  if (correoEnviadoA) {
    return (
      <main className="registro">
        <section className="registro-formulario">
          <div className="registro-card">
            <Logo ancho={200} className="registro-logo" />
            <h1 className="registro-titulo">Revisa tu correo</h1>
            <p className="registro-subtitulo">
              Enviamos un enlace de confirmación a{" "}
              <strong>{correoEnviadoA}</strong>. Ábrelo para activar tu cuenta.
              Después, inicia sesión con tu correo y la contraseña que creaste.
            </p>
            <p className="registro-nota">
              Si no lo ves en unos minutos, revisa la carpeta de spam o correo
              no deseado.
            </p>
            <Link className="registro-boton registro-boton-enlace" to="/login">
              Ir a iniciar sesión
            </Link>
          </div>
        </section>

        <PanelVisual />
      </main>
    );
  }

  return (
    <main className="registro">
      <section className="registro-formulario">
        <form className="registro-card" onSubmit={handleSubmit} noValidate>
          <Logo ancho={200} className="registro-logo" />

          <div>
            <h1 className="registro-titulo">Crea tu cuenta de nutricionista</h1>
            <p className="registro-subtitulo">
              Planifica dietas y sigue el IMC de tus pacientes en un solo lugar.
            </p>
          </div>

          <p className="registro-aviso">
            Beta de prueba: usa pacientes ficticios. No ingreses datos de
            pacientes reales.
          </p>

          {error ? (
            <p className="registro-error" role="alert">
              {error}
            </p>
          ) : null}

          <label className="registro-campo">
            Nombre completo
            <input
              type="text"
              name="nombreCompleto"
              autoComplete="name"
              value={nombreCompleto}
              onChange={(event) => setNombreCompleto(event.target.value)}
              disabled={enviando}
            />
          </label>

          <label className="registro-campo">
            Correo electrónico
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={enviando}
            />
          </label>

          <label className="registro-campo">
            País
            <select
              name="pais"
              value={pais}
              onChange={(event) => setPais(event.target.value)}
              disabled={enviando}
            >
              {PAISES.map((nombrePais) => (
                <option key={nombrePais} value={nombrePais}>
                  {nombrePais}
                </option>
              ))}
            </select>
          </label>

          <label className="registro-campo">
            ¿Cómo ejerces?
            <select
              name="tipoEjercicio"
              value={tipoEjercicio}
              onChange={(event) => setTipoEjercicio(event.target.value)}
              disabled={enviando}
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option value="independiente">De forma independiente</option>
              <option value="institucion">En una institución o empresa</option>
            </select>
          </label>

          {tipoEjercicio === "institucion" ? (
            <label className="registro-campo">
              Institución o empresa (opcional)
              <input
                type="text"
                name="institucion"
                autoComplete="organization"
                value={institucion}
                onChange={(event) => setInstitucion(event.target.value)}
                disabled={enviando}
              />
              <span className="registro-nota">
                Nos ayuda a entender en qué contextos se usaría ÑAM.
              </span>
            </label>
          ) : null}

          <label className="registro-campo">
            WhatsApp (opcional)
            <input
              type="tel"
              name="whatsapp"
              autoComplete="tel"
              value={whatsapp}
              onChange={(event) => setWhatsapp(event.target.value)}
              disabled={enviando}
            />
            <span className="registro-nota">
              Lo usaremos solo para pedirte tu opinión sobre la beta y validar
              si ÑAM resuelve problemas reales de tu trabajo. No enviaremos
              publicidad.
            </span>
          </label>

          <label className="registro-campo">
            Contraseña
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={enviando}
            />
          </label>

          <label className="registro-campo">
            Confirmar contraseña
            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              disabled={enviando}
            />
          </label>

          <label className="registro-consentimiento">
            <input
              type="checkbox"
              name="aceptaPolitica"
              checked={aceptaPolitica}
              onChange={(event) => setAceptaPolitica(event.target.checked)}
              disabled={enviando}
            />
            <span>
              Acepto la{" "}
              <Link to="/privacidad" target="_blank" rel="noopener noreferrer">
                Política de Privacidad
              </Link>{" "}
              y que ÑAM trate mis datos para crear mi cuenta, darme acceso a la
              beta y contactarme sobre ella.
            </span>
          </label>

          <button className="registro-boton" type="submit" disabled={enviando}>
            {enviando ? "Creando cuenta…" : "Crear cuenta"}
          </button>

          <p className="registro-subtitulo">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </form>
      </section>

      <PanelVisual />
    </main>
  );
}

function mensajeDeError(mensaje) {
  const texto = mensaje.toLowerCase();

  if (
    texto.includes("already registered") ||
    texto.includes("already been registered")
  ) {
    return "Este correo ya está registrado.";
  }

  if (texto.includes("database error") || texto.includes("no autorizado")) {
    return "No se pudo crear la cuenta. Revisa los datos e inténtalo de nuevo.";
  }

  if (texto.includes("rate limit")) {
    return "Se enviaron demasiados correos. Espera unos minutos e inténtalo de nuevo.";
  }

  if (texto.includes("invalid email") || texto.includes("email address")) {
    return "El correo electrónico no es válido.";
  }

  if (texto.includes("password")) {
    return "La contraseña no cumple los requisitos de seguridad.";
  }

  if (texto.includes("failed to fetch") || texto.includes("network")) {
    return "No hay conexión con el servidor. Revisa tu red e inténtalo de nuevo.";
  }

  return mensaje || "No se pudo completar el registro. Inténtalo de nuevo.";
}

export default Registro;
