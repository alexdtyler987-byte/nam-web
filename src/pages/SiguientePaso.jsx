import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

// Consultas.jsx avisa con este evento cuando se guarda o elimina una consulta.
const EVENTO_CONSULTAS = 'nam-consultas-cambio'

const estiloAviso = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  margin: '0 0 16px',
  padding: '14px 18px',
  borderRadius: 'var(--radio, 12px)',
  borderLeft: '4px solid var(--verde, #0f7b42)',
  background: '#e8f5ee',
}

// Aviso de la ficha que dice qué sigue después del registro del paciente.
// Se calcula con los datos guardados:
//  1. sin consultas       -> ir a «Consultas» a registrar la primera
//  2. con consultas, pero sin meta calórica o sin plan semanal -> ir a «Gasto y plan»
// No se muestra en la pestaña a la que invita a ir, ni cuando todo está completo.
function SiguientePaso({ paciente, plan, planCargado, conPlan, pestana, onIr }) {
  const [consultas, setConsultas] = useState(null)

  useEffect(() => {
    let cancelado = false

    async function contar() {
      const { count, error } = await supabase
        .from('CONSULTAS')
        .select('id', { count: 'exact', head: true })
        .eq('paciente_id', paciente.id)
      if (!cancelado) setConsultas(error ? null : (count ?? 0))
    }

    contar()
    window.addEventListener(EVENTO_CONSULTAS, contar)

    return () => {
      cancelado = true
      window.removeEventListener(EVENTO_CONSULTAS, contar)
    }
  }, [paciente.id, pestana])

  if (consultas === null || !planCargado) return null

  let paso = null

  if (consultas === 0) {
    paso = {
      destino: 'consultas',
      titulo: 'Registro completado. Siguiente paso: la primera consulta',
      texto: 'Ve a «Consultas» y anota lo evaluado y acordado con el paciente.',
      boton: 'Ir a Consultas',
    }
  } else if (plan?.meta_kcal == null || conPlan === false) {
    paso = {
      destino: 'plan',
      titulo: 'Último paso: el gasto y el plan',
      texto:
        plan?.meta_kcal == null
          ? 'Ve a «Gasto y plan», calcula y guarda la meta calórica y arma el plan semanal.'
          : 'Ve a «Gasto y plan» y arma el plan semanal.',
      boton: 'Ir a Gasto y plan',
    }
  }

  if (!paso || paso.destino === pestana) return null

  return (
    <div style={estiloAviso} role="status" aria-live="polite">
      <div>
        <strong>{paso.titulo}</strong>
        <p style={{ margin: '2px 0 0', fontSize: '0.9rem' }}>{paso.texto}</p>
      </div>
      <button type="button" className="registro-boton" onClick={() => onIr(paso.destino)}>
        {paso.boton}
      </button>
    </div>
  )
}

export default SiguientePaso