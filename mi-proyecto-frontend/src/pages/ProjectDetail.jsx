import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

// Importamos ambos componentes
import CreateActivity from '../components/CreateActivity';
import EditActivity from '../components/EditActivity';

// Componente Cabecera (sin cambios)
function ProjectDetailHeader({ projectTitle, onLogout }) {
    const navigate = useNavigate();
    return (
        <header className="flex flex-col p-4 border-b border-slate-200 dark:border-slate-700 bg-background-light dark:bg-background-dark">
            <div className="flex justify-between items-center w-full">
                <div className="flex items-center gap-2">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Página Anterior">
                        <span className="material-symbols-outlined">arrow_back_ios_new</span>
                    </button>
                    <Link to="/" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Página Principal">
                        <span className="material-symbols-outlined">home</span>
                    </Link>
                </div>
                <button onClick={onLogout} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Cerrar Sesión">
                    <span className="material-symbols-outlined text-red-500">logout</span>
                </button>
            </div>
            <div className="text-center mt-2"><h1 className="text-xl font-bold">{projectTitle}</h1></div>
        </header>
    );
}

// Componente Tarjeta de Actividad (sin cambios)
function ActivityCard({ activity, onEdit, onDelete }) {
    return (
        <div className="bg-slate-200 dark:bg-slate-700 rounded-lg p-4">
            <div className="flex justify-between items-start">
                <h3 className="font-bold text-md text-slate-800 dark:text-white">{activity.name}</h3>
                <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                    <button onClick={() => onEdit(activity)} title="Editar actividad" className="p-1 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600"><span className="material-symbols-outlined text-base">edit</span></button>
                    <button onClick={() => onDelete(activity.id)} title="Eliminar actividad" className="p-1 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600"><span className="material-symbols-outlined text-base text-red-500">delete</span></button>
                </div>
            </div>
            {activity.description && <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{activity.description}</p>}
            {activity.entregables && <p className="text-sm mt-2"><strong>Entregables:</strong> {activity.entregables}</p>}
            <div className="text-xs mt-3 text-slate-500 dark:text-slate-400"><span>Inicia: {activity.start_date}</span> | <span>Termina: {activity.end_date}</span></div>
        </div>
    );
}

// --- Componente Principal de la Página ---
function ProjectDetail() {
    const { id: projectId } = useParams();
    const [project, setProject] = useState(null);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isCreatingActivity, setIsCreatingActivity] = useState(false);
    
    // El estado 'editingActivityId' guardará el ID de la actividad que estamos editando
    const [editingActivityId, setEditingActivityId] = useState(null);

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        window.location.href = '/login';
    };

    const fetchActivities = async () => { /* ... (código sin cambios) ... */ };
    useEffect(() => { /* ... (código sin cambios) ... */ }, [projectId]);
    const handleDeleteActivity = async (activityId) => { /* ... (código sin cambios) ... */ };
    const handleDeleteProject = async () => { /* ... (código sin cambios) ... */ };

    // --- Rellenando el resto de funciones para que el código esté completo ---
    const fetchActivitiesFn = async () => {
        const token = localStorage.getItem('authToken');
        try {
            const response = await axios.get(`http://127.0.0.1:8001/api/projects/${projectId}/activities/`, { headers: { 'Authorization': `Bearer ${token}` } });
            setActivities(response.data);
        } catch (err) { console.error("Error al cargar actividades:", err); }
    };
    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('authToken');
                const projRes = await axios.get(`http://127.0.0.1:8001/api/projects/${projectId}/`, { headers: { 'Authorization': `Bearer ${token}` } });
                setProject(projRes.data);
                await fetchActivitiesFn();
            } catch (err) { setError('No se pudo cargar la info del proyecto.'); } 
            finally { setLoading(false); }
        };
        fetchAllData();
    }, [projectId]);
    const handleDeleteActivityFn = async (activityId) => {
        if (window.confirm('¿Eliminar esta actividad?')) {
            const token = localStorage.getItem('authToken');
            try {
                await axios.delete(`http://127.0.0.1:8001/api/projects/${projectId}/activities/${activityId}/`, { headers: { 'Authorization': `Bearer ${token}` } });
                fetchActivitiesFn();
            } catch (err) { alert('No se pudo eliminar.'); }
        }
    };

    if (loading) return <div className="text-center p-10">Cargando...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-white min-h-screen">
            {project && <ProjectDetailHeader projectTitle={project.title} onLogout={handleLogout} />}
            
            <main className="p-4 pb-20">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Actividades</h3>
                    <button onClick={() => setIsCreatingActivity(true)} className="flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg">
                        <span className="material-symbols-outlined">add</span>Añadir
                    </button>
                </div>

                <div className="space-y-4">
                    {activities.map(activity => (
                        <div key={activity.id}>
                            {editingActivityId === activity.id ? (
                                // Si estamos editando ESTA actividad, muestra el formulario
                                <EditActivity
                                    activity={activity}
                                    projectId={projectId}
                                    onClose={() => setEditingActivityId(null)} // Cierra poniendo el ID a null
                                    onActivityUpdated={() => {
                                        setEditingActivityId(null); // Cierra al guardar
                                        fetchActivitiesFn();
                                    }}
                                />
                            ) : (
                                // Si no, muestra la tarjeta normal
                                <ActivityCard 
                                    activity={activity} 
                                    onEdit={() => setEditingActivityId(activity.id)} // Al editar, guarda el ID
                                    onDelete={handleDeleteActivityFn}
                                />
                            )}
                        </div>
                    ))}
                    {activities.length === 0 && <div className="text-center text-slate-500 py-8 border-2 border-dashed rounded-lg"><p>Este proyecto aún no tiene actividades.</p></div>}
                </div>
                
                {/* El modal de CREACIÓN sigue apareciendo al final, porque es global */}
                {isCreatingActivity && <CreateActivity projectId={projectId} onClose={() => setIsCreatingActivity(false)} onActivityCreated={() => { setIsCreatingActivity(false); fetchActivitiesFn(); }} />}
            </main>
        </div>
    );
}

export default ProjectDetail;