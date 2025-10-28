import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Importamos Link y useNavigate

function CreateProject() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate(); // Hook para poder redirigir al usuario

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    // Validaciones básicas
    if (!title || !startDate || !endDate) {
      setError('Por favor, completa el título y las fechas.');
      return;
    }

    const token = localStorage.getItem('authToken'); // Obtenemos el token de autenticación

    try {
      const response = await fetch('http://127.0.0.1:8001/api/projects/', {
        method: 'POST', // Usamos el método POST para crear
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Incluimos el token de seguridad
        },
        body: JSON.stringify({
          title: title,
          description: description,
          start_date: startDate,
          end_date: endDate
        }),
      });

      if (response.ok) {
        // Si la respuesta es exitosa, volvemos a la lista de proyectos
        navigate('/'); 
      } else {
        // Si hay un error del servidor, lo mostramos
        const data = await response.json();
        setError(data.detail || 'Ocurrió un error al guardar el proyecto.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display flex flex-col h-screen text-slate-800 dark:text-white">
      <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
        {/* El botón ahora es un Link que te lleva a la página principal "/" */}
        <Link to="/" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold">Crear Nuevo Proyecto</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">Nombre del Proyecto</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-200 dark:bg-slate-800 rounded-lg px-4 py-3"
              placeholder="Ej: Construcción de Piscina"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">Descripción</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-200 dark:bg-slate-800 rounded-lg px-4 py-3"
              placeholder="Describe los detalles del proyecto"
              rows="4"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="start_date" className="block text-sm font-medium mb-2">Fecha de Inicio</label>
              <input
                id="start_date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-200 dark:bg-slate-800 rounded-lg px-4 py-3"
                required
              />
            </div>
            <div>
              <label htmlFor="end_date" className="block text-sm font-medium mb-2">Fecha de Fin</label>
              <input
                id="end_date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-slate-200 dark:bg-slate-800 rounded-lg px-4 py-3"
                required
              />
            </div>
          </div>
          
          {error && <p className="text-red-500 text-center">{error}</p>}
          
          <div className="pt-4">
            <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary/90 transition-colors">
              Guardar Proyecto
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CreateProject;