import { useState } from 'react';

/*
  Componente Login
  Simula autenticación del sistema SRAAV
*/

function Login() {

    // Estados
    const [usuario, setUsuario] = useState('');
    const [clave, setClave] = useState('');

    // Función login
    const iniciarSesion = (e) => {

        e.preventDefault();

        alert(
            "Bienvenido al sistema SRAAV: " + usuario
        );
    };

    return (

        <div className="card">

            <h2>Inicio de Sesión</h2>

            <form onSubmit={iniciarSesion}>

                <input
                    type="text"
                    placeholder="Usuario"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={clave}
                    onChange={(e) => setClave(e.target.value)}
                    required
                />

                <button type="submit">
                    Ingresar
                </button>

            </form>

        </div>
    );
}

export default Login;