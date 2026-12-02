import Diagnosticos from './Diagnosticos'

// Paso 4: diagnóstico (CIE-10). Cada diagnóstico se guarda al agregarlo.
// - onPaciente(paciente): la fila del paciente cambió (el diagnóstico principal se copia a PACIENTES para la app)
// - onFinalizar(): terminar el asistente
function PasoDiagnostico({ paciente, onPaciente, onAtras, onFinalizar }) {
  return (
    <div className="asistente-form">
      <p className="asistente-ayuda">
        Registra el diagnóstico si corresponde. El principal se mostrará también en la app del paciente.
        Puedes dejarlo para después desde la pestaña «Resumen».
      </p>

      <Diagnosticos paciente={paciente} onPacienteActualizado={onPaciente} />

      <div className="asistente-acciones">
        <button type="button" className="btn-secundario" onClick={onAtras}>
          Atrás
        </button>
        <span className="asistente-acciones-espacio" />
        <button type="button" className="registro-boton" onClick={onFinalizar}>
          Finalizar primera consulta
        </button>
      </div>
    </div>
  )
}

export default PasoDiagnostico