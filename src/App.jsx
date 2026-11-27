import { Routes, Route } from "react-router-dom";
import Registro from "./pages/Registro";
import Login from "./pages/Login";
import Panel from "./pages/Panel";
import Inicio from "./pages/Inicio";
import ListaPacientes from "./pages/ListaPacientes";
import DetallePaciente from "./pages/DetallePaciente";
import Privacidad from "./pages/Privacidad";
import CuentaActivada from "./pages/CuentaActivada";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Registro />} />
      <Route path="/login" element={<Login />} />
      <Route path="/privacidad" element={<Privacidad />} />
      <Route path="/cuenta-activada" element={<CuentaActivada />} />
      <Route path="/panel" element={<Panel />}>
        <Route index element={<Inicio />} />
        <Route path="pacientes" element={<ListaPacientes />} />
        <Route path="pacientes/:id" element={<DetallePaciente />} />
      </Route>
    </Routes>
  );
}

export default App;
