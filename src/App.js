import './App.css';
import { useState } from 'react';
import Login from './components/Login';
/*
  Sistema SRAAV
  Frontend desarrollado con React JS
*/

function App() {

  // Estados para capturar datos del formulario
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [marca, setMarca] = useState('');

  // Lista de dispositivos
  const [dispositivos, setDispositivos] = useState([]);

  // Función para registrar dispositivos
  const registrarDispositivo = (e) => {

    e.preventDefault();

    // Crear nuevo dispositivo
    const nuevoDispositivo = {
      nombre,
      tipo,
      marca
    };

    // Agregar a la lista
    setDispositivos([...dispositivos, nuevoDispositivo]);

    // Limpiar campos
    setNombre('');
    setTipo('');
    setMarca('');
  };

  return (

    <div className="container">

      <h1>SRAAV</h1>

      <h2>Sistema de Automatización de Audio y Video</h2>
      <Login />

      <form
        className="formulario"
        onSubmit={registrarDispositivo}
      >

        <input
          type="text"
          placeholder="Nombre del dispositivo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Tipo de dispositivo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          required
        />

        <button type="submit">
          Registrar
        </button>

      </form>

      <h2>Dispositivos registrados</h2>

      {
        dispositivos.map((dispositivo, index) => (

          <div className="card" key={index}>

            <p>
              <strong>Nombre:</strong> {dispositivo.nombre}
            </p>

            <p>
              <strong>Tipo:</strong> {dispositivo.tipo}
            </p>

            <p>
              <strong>Marca:</strong> {dispositivo.marca}
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default App;