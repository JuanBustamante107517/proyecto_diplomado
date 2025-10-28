import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProjects = async () => {
            const token = localStorage.getItem('authToken');
            try {
                const response = await axios.get('http://127.0.0.1:8001/api/projects/', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setProjects(response.data);
            } catch (err) {
                setError('No se pudieron cargar los proyectos. Inténtalo de nuevo.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    if (loading) return <p className="text-center text-slate-500 mt-10">Cargando proyectos...</p>;
    if (error) return <p className="text-center text-red-500 mt-10">Error: {error}</p>;

    return (
        <div className="relative h-full">
            {/* Contenedor de la lista de proyectos */}
            <main className="px-4 py-4">
                <div className="space-y-4">
                    {projects.length > 0 ? (
                        projects.map((project) => (
                            <Link 
                                to={`/project/${project.id}`} 
                                key={project.id} 
                                className="block bg-slate-200 dark:bg-slate-800 rounded-lg p-4 transition-transform transform hover:-translate-y-1 hover:shadow-lg"
                            >
                                <h2 className="font-bold text-md">{project.title}</h2>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{project.description}</p>
                                <div className="text-xs mt-3 text-slate-500">
                                    <span>Inicia: {project.start_date}</span> | <span>Termina: {project.end_date}</span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="text-center text-slate-500 mt-12">
                            <span className="material-symbols-outlined text-6xl text-slate-400">folder_off</span>
                            <p className="mt-4">No hay proyectos para mostrar.</p>
                            <p className="text-sm">¡Crea uno nuevo con el botón +!</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Botón flotante para añadir nuevo proyecto */}
            <Link 
                to="/create" 
                className="fixed bottom-24 right-6 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/90 transition-transform transform hover:scale-110"
                title="Crear nuevo proyecto"
            >
                <span className="material-symbols-outlined">add</span>
            </Link>
        </div>
    );
}

export default ProjectList;