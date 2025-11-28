import logo from "../assets/logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const usuarioData = localStorage.getItem('usuario');
    if (usuarioData) {
      setUsuario(JSON.parse(usuarioData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
    navigate('/');
  };

  const showNavigation = location.pathname !== "/";

  return (
    <header className="fixed top-0 left-0 w-full bg-black text-white shadow-md z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div 
          className="flex items-center cursor-pointer hover:opacity-80 transition" 
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Abeja Real" className="h-12 w-auto" />
          <span className="ml-3 text-2xl font-bold text-yellow-400">Abeja Real</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Información del usuario */}
          {usuario && (
            <div className="flex items-center gap-3">
              <span className="text-yellow-400">
                {usuario.nombre} ({usuario.rol})
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
              >
                Cerrar Sesión
              </button>
            </div>
          )}

          {/* Menú desplegable */}
          {showNavigation ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 transition font-bold"
              >
                 Inicio 
              </button>
              
              {usuario && usuario.rol === 'admin' && (
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      navigate(e.target.value);
                    }
                  }}
                  className="bg-black text-yellow-400 border border-yellow-400 rounded-lg px-3 py-2 hover:bg-gray-800 transition"
                  value={location.pathname}
                >
                  <option value="" disabled>Opciones de Admin</option>
                  <option value="/registrar-cliente"> Registrar Cliente</option>
                  <option value="/registrar-producto"> Registrar Producto</option>
                  <option value="/registrar-pedido"> Registrar Pedido</option>
                  <option value="/actualizar-stock"> Actualizar Stock</option>
                  <option value="/inventario"> Inventario</option>
                  <option value="/historial"> Historial</option>
                </select>
              )}
            </div>
          ) : (
            <select
              onChange={(e) => {
                if (e.target.value) {
                  navigate(e.target.value);
                }
              }}
              className="bg-black text-yellow-400 border border-yellow-400 rounded-lg px-3 py-2 hover:bg-gray-800 transition"
              defaultValue=""
            >
              <option value="" disabled>Navegar a...</option>
              <option value="/login"> {usuario ? 'Mi Cuenta' : 'Iniciar Sesión'}</option>
              {usuario && usuario.rol === 'admin' && (
                <>
                  <option value="/registrar-cliente"> Registrar Cliente</option>
                  <option value="/registrar-producto"> Registrar Producto</option>
                  <option value="/registrar-pedido"> Registrar Pedido</option>
                  <option value="/actualizar-stock"> Actualizar Stock</option>
                  <option value="/inventario"> Inventario</option>
                  <option value="/historial"> Historial</option>
                </>
              )}
            </select>
          )}
        </div>
      </nav>
    </header>
  );
}