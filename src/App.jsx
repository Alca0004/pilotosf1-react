import { useState } from "react";

import "./App.css";
import ListaPilotosPage from "./pages/ListaPilotosPage";
import ListaPilotoForm from "./pages/ListaPilotoForm";

function App() {
  return (
    <>
      <div>
        <ListaPilotosPage />
        <ListaPilotoForm />
      </div>
    </>
  );
}

export default App;
