import React, { useState } from 'react';
import axios from 'axios';

function CreateActivity({ projectId, onClose, onActivityCreated }) {
  // 1. Usamos 'name' para el estado, para que coincida con el backend.
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [entregables, setEntregables] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    // Validación simple
    if (!name || !startDate || !endDate) {
      setError('Por favor, completa el nombre y las fechas.');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setError('La fecha de fin no puede ser anterior a la de inicio.');
      return;
    }

    // Objeto de datos que enviaremos al backend
    const activityData = {
      // 2. ¡LA CORRECCIÓN CLAVE! La clave aquí es 'name'.
      name: name,
      description: description,
      entregables: entregables,
      start_date: startDate,
      end_date: endDate,
    };

    const token = localStorage.getItem('authToken');
    const url = `http://127.0.0.1:8001/api/projects/${projectId}/activities/`;

    try {
      await axios.post(url, activityData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Si la petición es exitosa:
      onActivityCreated(); // Avisa al componente padre para que refresque la lista.
      onClose();           // Cierra el modal.

    } catch (err) {
      if (err.response && err.response.data) {
        // Muestra un error más específico del backend si está disponible
        const errorMessages = Object.values(err.response.data).flat().join(' ');
        setError(errorMessages || 'Ocurrió un error al guardar la actividad.');
      } else {
        setError('No se pudo conectar con el servidor.');
      }
      console.error(err);
    }
  };

  return (
    // Estructura del Modal
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-background-dark p-6 rounded-lg w-full max-w-md mx-4 shadow-xl">
        <h2 className="text-xl font-bold mb-6 text-white">Nueva Actividad</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label htmlFor="activity-name" className="block text-sm font-medium mb-2 text-white/90">Nombre de la actividad</label>
            <input
              id="activity-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength="50"
              className="w-full bg-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
            />
            <p className="text-right text-xs text-slate-400 mt-1">
              {name.length} / 50
            </p>
          </div>

          <div>
            <label htmlFor="activity-description" className="block text-sm font-medium mb-2 text-white/90">Descripción</label>
            <textarea
              id="activity-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
              maxLength="200"
              className="w-full bg-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
            ></textarea>
            <p className="text-right text-xs text-slate-400 mt-1">
              {description.length} / 200
            </p>
          </div>

          <div>
            <label htmlFor="activity-entregables" className="block text-sm font-medium mb-2 text-white/90">Entregables</label>
            <textarea
              id="activity-entregables"
              value={entregables}
              onChange={(e) => setEntregables(e.target.value)}
              rows="2"
              maxLength="100"
              className="w-full bg-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
            ></textarea>
            <p className="text-right text-xs text-slate-400 mt-1">
              {entregables.length} / 100
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-white/90">Fecha de Inicio</label>
              <input
                type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-white/90">Fecha de Fin</label>
              <input
                type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded-lg">{error}</p>}
          
          <div className="flex justify-end gap-4 pt-2">
            <button type="button" onClick={onClose} className="py-2 px-4 rounded-lg text-white/70 hover:bg-slate-700 transition-colors">
              Cancelar
            </button>
            <button type="submit" className="bg-primary py-2 px-4 rounded-lg text-white font-bold hover:bg-primary/90 transition-colors">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateActivity;