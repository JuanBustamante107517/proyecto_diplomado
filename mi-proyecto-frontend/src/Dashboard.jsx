import React from 'react'; // <-- Comma removed from this line
import { Link } from 'react-router-dom';

// --- Tarjeta de Estadística (Componente reutilizable) ---
const StatCard = ({ icon, value, label, colorClass }) => (
  <div className="bg-slate-200 dark:bg-slate-800 p-4 rounded-lg flex items-center gap-4">
    <div className={`p-2 rounded-full ${colorClass}`}>
      <span className="material-symbols-outlined text-white">{icon}</span>
    </div>
    <div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

// --- Tarjeta de Actividad (Componente reutilizable) ---
const ActivityCard = ({ activity }) => (
    <Link to={`/project/${activity.project}`} 
        className="bg-slate-200 dark:bg-slate-800 p-4 rounded-lg flex items-center gap-4 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
        <div className="p-2 rounded-full bg-red-500/20 text-red-500">
             <span className="material-symbols-outlined">schedule</span>
        </div>
        <div className="flex-1">
            <p className="font-bold">{activity.title}</p>
            <p className="text-sm text-slate-500">Proyecto: {activity.projectName}</p>
            <p className="text-xs text-red-500 font-semibold mt-1">Vence: {activity.end_date}</p>
        </div>
    </Link>
);


function Dashboard() {
  const [stats, setStats] = React.useState({
    totalProjects: 0,
    ongoingProjects: 0,
    completedProjects: 0,
    upcomingActivities: [],
  });
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const parseDate = (dateString) => {
        const [year, month, day] = dateString.split('-').map(Number);
        return new Date(year, month - 1, day);
    };

    const fetchAllProjects = async () => {
      const token = localStorage.getItem('authToken');
      try {
        const response = await fetch('http://127.0.0.1:8001/api/projects/', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) {
          throw new Error('No se pudieron cargar los datos.');
        }
        const projects = await response.json();
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let ongoing = 0;
        let completed = 0;
        let upcoming = [];

        projects.forEach(project => {
          const endDate = parseDate(project.end_date);
          if (endDate < today) {
            completed++;
          } else {
            ongoing++;
          }

          project.activities.forEach(activity => {
            const activityEndDate = parseDate(activity.end_date);
            const diffDays = (activityEndDate - today) / (1000 * 60 * 60 * 24);

            if (diffDays >= 0 && diffDays <= 7) {
              upcoming.push({ ...activity, projectName: project.title });
            }
          });
        });

        setStats({
          totalProjects: projects.length,
          ongoingProjects: ongoing,
          completedProjects: completed,
          upcomingActivities: upcoming.sort((a, b) => parseDate(a.end_date) - parseDate(b.end_date)),
        });

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProjects();
  }, []);

  if (loading) return <p className="text-center text-slate-500 py-10">Cargando estadísticas...</p>;
  if (error) return <p className="text-center text-red-500 py-10">Error: {error}</p>;

  return (
    <div className="p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-500">Resumen general de tus proyectos.</p>
      </header>
      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard icon="business_center" value={stats.totalProjects} label="Proyectos Totales" colorClass="bg-blue-500" />
        <StatCard icon="sync" value={stats.ongoingProjects} label="En Curso" colorClass="bg-yellow-500" />
        <StatCard icon="check_circle" value={stats.completedProjects} label="Completados" colorClass="bg-green-500" />
      </section>

      <section>
        <h2 className="text-lg font-bold mb-4">Próximas a Vencer (7 días)</h2>
        <div className="space-y-4">
          {stats.upcomingActivities.length > 0 ? (
            stats.upcomingActivities.map(act => (
              <ActivityCard key={act.id} activity={act} />
            ))
          ) : (
            <p className="text-center text-slate-500 py-4">¡Ninguna actividad vence pronto!</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;