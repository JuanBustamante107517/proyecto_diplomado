import React, { useState } from 'react';
import { jwtDecode } from 'jwt-decode'; // Importamos la herramienta

function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:8001/api/token/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (response.ok) {
        const data = await response.json();

        // --- ESTA PARTE ES LA NUEVA ---
        // Le pedimos que nos muestre la información del usuario en la consola
        const decodedToken = jwtDecode(data.access); 
        console.log('--- INFORMACIÓN DEL USUARIO LOGUEADO ---');
        console.log(decodedToken);

        onLoginSuccess(data.access);
      } else {
        setError('Usuario o contraseña incorrectos.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="bg-background-dark font-display flex items-center justify-center h-screen text-white">
      <div className="w-full max-w-xs">
        <h1 className="text-3xl font-bold text-center mb-6">Iniciar Sesión</h1>
        <form onSubmit={handleSubmit} className="bg-slate-800 rounded-lg px-8 pt-6 pb-8">
          <div className="mb-4">
            <label className="block text-slate-400 text-sm font-bold mb-2">Usuario</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="bg-slate-700 rounded w-full py-3 px-4" />
          </div>
          <div className="mb-6">
            <label className="block text-slate-400 text-sm font-bold mb-2">Contraseña</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-slate-700 rounded w-full py-3 px-4" />
          </div>
          {error && <p className="text-red-500 text-xs mb-4">{error}</p>}
          <button type="submit" className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg w-full">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;