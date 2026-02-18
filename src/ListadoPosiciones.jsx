import { useState } from "react";

const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function ListadoPosiciones({ posiciones, candidato }) {
  const [repositorios, setRepositorios] = useState({});

  const manejarCambio = (idTrabajo, valor) => {
    setRepositorios({
      ...repositorios,
      [idTrabajo]: valor,
    });
  };

  const enviarPostulacion = async (idTrabajo) => {
    try {
      const respuesta = await fetch(
        `${BASE_URL}/api/candidate/apply-to-job`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            uuid: candidato.uuid,
            jobId: idTrabajo,
              applicationId: candidato.applicationId,  
            candidateId: candidato.candidateId,
            repoUrl: repositorios[idTrabajo],
          }),
        }
      );

      if (!respuesta.ok) {
        throw new Error("Error al enviar la postulación");
      }

      const datos = await respuesta.json();

      if (datos.ok) {
        alert("Postulación enviada correctamente");
      }
    } catch (error) {
      alert("Hubo un error al enviar la postulación");
    }
  };

  return (
  <div>
    <p>Puestos disponibles</p>

    {posiciones.map((puesto) => (
      <div key={puesto.id} className="puesto">
        <h3>{puesto.title}</h3>

        <input
          type="text"
          placeholder="URL de tu repositorio"
          className="input-repo"
          value={repositorios[puesto.id] || ""}
          onChange={(e) =>
            manejarCambio(puesto.id, e.target.value)
          }
        />

        <button
          className="boton-submit"
          onClick={() => enviarPostulacion(puesto.id)}
        >
          Enviar
        </button>
      </div>
    ))}
  </div>
);

}

export default ListadoPosiciones;
