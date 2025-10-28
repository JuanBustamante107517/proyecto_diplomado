import React from 'react';

// --- Función de Ayuda 1: Para parsear las fechas ---
// Convierte una fecha en formato "YYYY-MM-DD" a un objeto de fecha de JavaScript.
// Es importante ajustar la zona horaria para evitar errores de un día.
const parseDate = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

// --- Función de Ayuda 2: Para calcular la diferencia de días ---
// Calcula cuántos días hay entre dos fechas.
const diffDays = (date1, date2) => {
  const oneDay = 1000 * 60 * 60 * 24;
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  return Math.ceil(diffTime / oneDay) + 1; // +1 para incluir el día de inicio
};

function Cronograma({ project }) {
  if (!project || !project.activities || project.activities.length === 0) {
    return (
      <div className="text-center text-slate-500 py-10">
        <p>No hay actividades para mostrar en el cronograma.</p>
        <p className="text-sm mt-1">Añade al menos una actividad en "Datos Generales".</p>
      </div>
    );
  }

  // 1. Parseamos las fechas principales del proyecto
  const projectStartDate = parseDate(project.start_date);
  const projectEndDate = parseDate(project.end_date);
  
  // 2. Calculamos la duración total del proyecto en días
  const totalProjectDays = diffDays(projectStartDate, projectEndDate);

  return (
    <div className="p-4 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-x-auto">
      <h3 className="font-bold text-lg mb-4">Cronograma del Proyecto</h3>
      
      <div className="space-y-2">
        {/* 3. Mapeamos cada actividad para crear una fila en el cronograma */}
        {project.activities.map(activity => {
          const activityStartDate = parseDate(activity.start_date);
          const activityEndDate = parseDate(activity.end_date);

          // 4. Calculamos la duración de la actividad y su punto de inicio
          const offsetDays = diffDays(projectStartDate, activityStartDate) - 1;
          const activityDays = diffDays(activityStartDate, activityEndDate);

          // 5. Convertimos los días a porcentajes para el estilo CSS
          const leftPercentage = (offsetDays / totalProjectDays) * 100;
          const widthPercentage = (activityDays / totalProjectDays) * 100;

          return (
            <div key={activity.id} className="flex items-center">
              {/* Etiqueta con el nombre de la actividad */}
              <div className="w-1/4 pr-4 text-sm font-medium truncate" title={activity.title}>
                {activity.title}
              </div>
              {/* Contenedor de la línea de tiempo */}
              <div className="w-3/4 bg-slate-300 dark:bg-slate-700 rounded-full h-8 relative">
                {/* La barra de la actividad, posicionada dinámicamente */}
                <div
                  className="absolute top-0 bg-primary/80 h-8 rounded-full"
                  style={{
                    left: `${leftPercentage}%`,
                    width: `${widthPercentage}%`,
                  }}
                  // Tooltip que muestra las fechas al pasar el cursor
                  title={`${activity.title}: ${activity.start_date} al ${activity.end_date}`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Leyenda de fechas del proyecto */}
      <div className="flex justify-between text-xs text-slate-500 mt-2">
        <span>{project.start_date}</span>
        <span>{project.end_date}</span>
      </div>
    </div>
  );
}

export default Cronograma;