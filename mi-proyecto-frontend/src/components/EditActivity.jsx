import React, { useState } from 'react';
import axios from 'axios';

// Este componente ahora es un simple formulario, no un modal.
function EditActivity({ activity, projectId, onClose, onActivityUpdated }) {
  const [name, setName] = useState(activity.name);
  const [description, setDescription] = useState(activity.description || '');
  const [entregables, setEntregables] = useState(activity.entregables || '');
  const [startDate, setStartDate] = useState(activity.start_date);
  const [endDate, setEndDate] = useState(activity.end_date);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const updatedActivityData = { name, description, entregables, start_date: startDate, end_date: endDate };
    const token = localStorage.getItem('authToken');
    const url = `http://127.0.0.1:8001/api/projects/${projectId}/activities/${activity.id}/`;
    try {
      await axios.put(url, updatedActivityData, { headers: { 'Authorization': `Bearer ${token}` } });
      onActivityUpdated(); // Llama a esta función para refrescar la lista y cerrar el formulario
    } catch (err) {
      setError('Ocurrió un error al actualizar.');
      console.error(err);
    }
  };

  return (
    <div className="bg-slate-300 dark:bg-slate-800 p-4 rounded-lg border-2 border-primary">
      <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Editando Actividad</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-200 dark:bg-slate-700 rounded-lg px-3 py-2"/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Descripción</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="w-full bg-slate-200 dark:bg-slate-700 rounded-lg px-3 py-2"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Entregables</label>
          <textarea value={entregables} onChange={(e) => setEntregables(e.target.value)} rows="2" className="w-full bg-slate-200 dark:bg-slate-700 rounded-lg px-3 py-2"></textarea>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fecha de Inicio</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full bg-slate-200 dark:bg-slate-700 rounded-lg px-3 py-2"/>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Fecha de Fin</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full bg-slate-200 dark:bg-slate-700 rounded-lg px-3 py-2"/>
          </div>
        </div>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <div className="flex justify-end gap-4 pt-2">
          <button type="button" onClick={onClose} className="py-2 px-4 rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600">Cancelar</button>
          <button type="submit" className="bg-primary py-2 px-4 rounded-lg text-white font-bold">Guardar Cambios</button>
        </div>
      </form>
    </div>
  );
}

export default EditActivity;