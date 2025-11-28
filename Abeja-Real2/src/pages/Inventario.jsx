import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { API_ENDPOINTS, getAuthHeaders } from '../config/api';

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {

      const response = await fetch('http://localhost:5000/api/productos/');
      console.log('Cargando productos del inventario...');
      const token = localStorage.getItem('token');

    

      if (response.ok) {
        const data = await response.json();
        setProductos(data.productos);
      } else {
        setError('Error al cargar los productos');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">Cargando inventario...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-6 text-amber-600 hover:text-amber-700 font-semibold flex items-center"
        >
          ← Volver al Inicio
        </button>

        <h1 className="text-3xl font-bold text-center mb-8 text-amber-700">
          Inventario de Productos
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map(producto => (
            <div key={producto.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-amber-700 mb-2">{producto.nombre}</h3>
              <p className="text-gray-600 mb-3">{producto.descripcion || 'Sin descripción'}</p>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-green-600">
                  ${producto.precio?.toLocaleString()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  producto.stock > 10 ? 'bg-green-100 text-green-800' : 
                  producto.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-red-100 text-red-800'
                }`}>
                  Stock: {producto.stock}
                </span>
              </div>
            </div>
          ))}
        </div>

        {productos.length === 0 && !error && (
          <div className="text-center py-8 text-gray-500">
            No hay productos en el inventario
          </div>
        )}
      </div>
    </div>
  );
}