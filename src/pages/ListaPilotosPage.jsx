import React from "react";
import { useState } from "react";

const ListaPilotosPage = () => {
  const [pilotos, setPilotos] = useState([
    {
      id: 1,
      nombre: "",
      origen: "",
      vehiculo: "",
    },
  ]);

  const [mode, setMode] = useState("LIST");
  const handleDelete = (id) => {
    setPilotos(pilotos.filter((piloto) => piloto.id !== id));
  };
  return (
    <div>
      <h1>Lista de Pilotos</h1>
      {mode === "LIST" && (
        <>
          <button onClick={() => setMode("CREATE")}>Crear Piloto</button>
          <ul>
            {pilotos.map((piloto) => (
              <li key={piloto.id}>
                {piloto.nombre}
                <button onClick={() => handleDelete(piloto.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </>
      )}{" "}
    </div>
  );
};

export default ListaPilotosPage;
