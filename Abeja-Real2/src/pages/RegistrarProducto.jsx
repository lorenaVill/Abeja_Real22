import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS, getAuthHeaders } from '../config/api';

export default function RegistrarProducto() {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    const token = localStorage.getItem('token');

    try {
      const response = await fetch(API_ENDPOINTS.productos, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...formData,
          precio: parseFloat(formData.precio),
          stock: parseInt(formData.stock)
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Producto registrado exitosamente');
        setFormData({ nombre: '', descripcion: '', precio: '', stock: '' });
      } else {
        setError(data.error || 'Error al registrar producto');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-20 px-6">
      <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg">
        <button
          onClick={() => navigate('/')}
          className="mb-4 text-amber-600 hover:text-amber-700 font-semibold flex items-center"
        >
          ← Volver al Inicio
        </button>
        
        <h1 className="text-3xl font-bold text-center mb-6 text-amber-700">
          Registrar Producto
        </h1>

        {message && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 mb-2">Nombre del producto *</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="nombre"
              placeholder="Nombre del producto"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Descripción</label>
            <textarea 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="descripcion"
              placeholder="Descripción del producto"
              rows="3"
              value={formData.descripcion}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Precio *</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="precio"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={formData.precio}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Stock inicial</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="stock"
              type="number"
              placeholder="0"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 mt-4 disabled:opacity-50"
          >
            {loading ? 'Registrando...' : 'Registrar Producto'}
          </button>
        </form>
      </div>
    </div>
  );
}
