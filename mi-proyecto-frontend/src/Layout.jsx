import React from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';

// El componente NavItem no cambia.
const NavItem = ({ to, icon, label }) => (
    <NavLink
        to={to}
        end
        className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center gap-1 p-2 rounded-lg ${
                isActive ? 'text-primary' : 'text-slate-500 hover:text-primary/80'
            }`
        }
    >
        <span className="material-symbols-outlined">{icon}</span>
        <span className="text-xs font-bold">{label}</span>
    </NavLink>
);

// --- Componente de Cabecera (MODIFICADO) ---
function Header({ handleLogout }) {
    const location = useLocation();
    const navigate = useNavigate();

    // La lógica para el título sigue igual
    let title = 'Inicio';
    if (location.pathname === '/projects') {
        title = 'Mis Proyectos';
    } else if (location.pathname === '/dashboard') {
        title = 'Dashboard';
    } else if (location.pathname.startsWith('/project/')) {
        title = 'Detalle del Proyecto';
    }

    const showBackButton = location.pathname !== '/';

    return (
        // El Header ahora tiene una estructura vertical (flex-col)
        <header className="flex flex-col p-4 border-b border-slate-200 dark:border-slate-700">
            {/* Fila superior para los botones */}
            <div className="flex justify-between items-center w-full">
                {/* Botón de Volver Condicional */}
                {showBackButton ? (
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
                        title="Volver"
                    >
                        <span className="material-symbols-outlined">arrow_back_ios_new</span>
                    </button>
                ) : (
                    // Espaciador para alinear el botón de logout a la derecha
                    <div className="w-10 h-10"></div> 
                )}
                
                {/* Botón de Logout */}
                <button
                    onClick={handleLogout}
                    className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
                    title="Cerrar Sesión"
                >
                    <span className="material-symbols-outlined text-red-500">logout</span>
                </button>
            </div>

            {/* Fila inferior para el título, centrado */}
            <div className="text-center mt-2">
                <h1 className="text-xl font-bold">{title}</h1>
            </div>
        </header>
    );
}

// El componente Layout principal no cambia su estructura.
function Layout({ handleLogout }) {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display flex flex-col h-screen text-slate-800 dark:text-white">
            <Header handleLogout={handleLogout} />

            <main className="flex-1 overflow-y-auto">
                <Outlet />
            </main>

            <footer className="sticky bottom-0 bg-slate-200/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-slate-300 dark:border-slate-700">
                <nav className="flex justify-around p-2">
                    <NavItem to="/" icon="home" label="Inicio" />
                    <NavItem to="/projects" icon="business_center" label="Proyectos" />
                    <NavItem to="/dashboard" icon="monitoring" label="Dashboard" />
                </nav>
            </footer>
        </div>
    );
}

export default Layout;