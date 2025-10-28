import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem('authToken');
      try {
        // Hacemos la petición a la nueva URL de la API de usuarios
        const response = await fetch('http://127.0.0.1:8001/api/users/', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          throw new Error('No se pudo cargar la lista de usuarios.');
        }
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p className="text-center text-white mt-10">Cargando usuarios...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">Error: {error}</p>;

  return (
    <div className="bg-background-dark font-display flex flex-col h-screen text-white">
      <header className="flex items-center justify-between p-4 border-b border-slate-700">
        <Link to="/" className="p-2 rounded-full hover:bg-slate-800">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold">Administrar Usuarios</h1>
        <Link to="/users/create" className="p-2 rounded-full hover:bg-slate-700">
          <span className="material-symbols-outlined">add</span>
        </Link>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="space-y-4">
          {users.map(user => (
            <div key={user.id} className="bg-slate-800 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-bold">{user.first_name} {user.last_name}</p>
                <p className="text-sm text-slate-400">{user.email}</p>
                <p className="text-xs text-slate-500 mt-1">Username: {user.username}</p>
              </div>
              {/* Aquí podríamos añadir botones para editar o eliminar en el futuro */}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default UserList;