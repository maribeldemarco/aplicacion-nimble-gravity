import { useState, useEffect } from "react";
import ListadoPosiciones from "./ListadoPosiciones";
import "./App.css";


const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

  const EMAIL = "maribeldemarco@gmail.com";
function App() {
  const [candidato, setCandidato] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [posiciones, setPosiciones] = useState([]);

  useEffect(() => {
    const Candidatos = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/api/candidate/get-by-email?email=${EMAIL}`
        );
        if (!res.ok) throw new Error("Error en traer los datos");
        
        const data = await res.json();
        setCandidato(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    Candidatos();
  }, []);
  
  useEffect(() => {
  const Posiciones = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/jobs/get-list`);
      if (!res.ok) throw new Error("Error al traer las posiciones");
      const data = await res.json();
setPosiciones(data);
    } catch (err) {
      setError(err.message);
    }
  };

  Posiciones();
}, []);

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

 return (
  <div className="contenedor">
  <h1>Datos de mi candidatura</h1>

<div className="datos-candidato">
  <p><strong>Nombre:</strong> {candidato.firstName}</p>
  <p><strong>Apellido:</strong> {candidato.lastName}</p>
  <p><strong>Email:</strong> {candidato.email}</p>
  <p><strong>UUID:</strong> {candidato.uuid}</p>
  <p><strong>Candidate ID:</strong> {candidato.candidateId}</p>
  <p><strong>Application ID:</strong> {candidato.applicationId}</p>
</div>

    <ListadoPosiciones posiciones={posiciones} candidato={candidato} />
  </div>
);

}

export default App;
