import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Layout from './Layout';
import Home from './Home';
import Dashboard from './Dashboard';
import ProjectList from './ProjectList';
import CreateProject from './CreateProject';
import ProjectDetail from './pages/ProjectDetail';
import UserList from './UserList'; // <-- 1. Importar UserList
import CreateUser from './CreateUser'; // <-- 2. Importar CreateUser
import './index.css';

// Hook de autenticación (sin cambios)
function useAuth() {
    const [token, setToken] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        if (storedToken) {
            setToken(storedToken);
        }
        setIsLoading(false);
    }, []);

    const handleLoginSuccess = (newToken) => {
        localStorage.setItem('authToken', newToken);
        setToken(newToken);
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setToken(null);
    };

    return { token, isLoading, handleLoginSuccess, handleLogout };
}

function App() {
    const { token, isLoading, handleLoginSuccess, handleLogout } = useAuth();

    if (isLoading) {
        return null;
    }

    return (
        <BrowserRouter>
            <Routes>
                {token ? (
                    <>
                        {/* Rutas que usan el Layout principal */}
                        <Route element={<Layout handleLogout={handleLogout} />}>
                            <Route path="/" element={<Home />} />
                            <Route path="/projects" element={<ProjectList />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/profile" element={<div>Página de Perfil</div>} />
                            <Route path="/help" element={<div>Página de Ayuda</div>} />
                        </Route>

                        {/* Rutas de página completa */}
                        <Route path="/create" element={<CreateProject />} />
                        <Route path="/project/:id" element={<ProjectDetail />} />
                        
                        {/* --- 3. NUEVAS RUTAS PARA USUARIOS --- */}
                        <Route path="/users" element={<UserList />} />
                        <Route path="/users/create" element={<CreateUser />} />
                    </>
                ) : (
                    <Route path="/*" element={<Login onLoginSuccess={handleLoginSuccess} />} />
                )}
            </Routes>
        </BrowserRouter>
    );
}

export default App;