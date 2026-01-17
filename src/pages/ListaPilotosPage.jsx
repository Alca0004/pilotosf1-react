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

  const [newPiloto, setNewPiloto] = useState({
    nombre: "",
    origen: "",
    vehiculo: "",
  });

  const [mode, setMode] = useState("LIST");
  const handleDelete = (id) => {
    setPilotos(pilotos.filter((piloto) => piloto.id !== id));
  };
  const handleSave = () => {
    setPilotos([...pilotos, { id: Date.now(), ...newPiloto }]);
    setNewPiloto({ nombre: "", origen: "", vehiculo: "" });
    setMode("LIST");
  };

  const handleCancel = () => {
    setNewPiloto({ nombre: "", origen: "", vehiculo: "" });
    setMode("LIST");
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
      )}
      {mode === "CREATE" && (
        <>
          <input type="text" placeholder="nombre" value={newPiloto.nombre} onChange={(e) => setNewPiloto({ ...newPiloto, nombre: e.target.value })} />
          <input type="text" placeholder="origen" value={newPiloto.origen} onChange={(e) => setNewPiloto({ ...newPiloto, origen: e.target.value })} />
          <input type="text" placeholder="vehiculo" value={newPiloto.vehiculo} onChange={(e) => setNewPiloto({ ...newPiloto, vehiculo: e.target.value })} />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      )}
    </div>
  );
};

export default ListaPilotosPage;
