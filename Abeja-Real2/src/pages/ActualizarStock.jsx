import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS, getSimpleHeaders } from '../config/api';

export default function ActualizarStock() {
  const [formData, setFormData] = useState({
    producto_id: '',
    nuevo_stock: ''
  });
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API_ENDPOINTS.productos, {
        headers: getSimpleHeaders(),
      });
      
      if (response.ok) {
        const data = await response.json();
        setProductos(data.productos);
      }
    } catch (err) {
      console.error('Error cargando productos:', err);
    }
  };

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
      const response = await fetch(API_ENDPOINTS.inventario.updateStock, {
        method: 'POST',
        headers: getSimpleHeaders(),
        body: JSON.stringify({
          producto_id: parseInt(formData.producto_id),
          nuevo_stock: parseInt(formData.nuevo_stock)
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Stock actualizado exitosamente');
        setFormData({ producto_id: '', nuevo_stock: '' });
        cargarProductos(); // Recargar la lista de productos
      } else {
        setError(data.error || 'Error al actualizar stock');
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
          Actualizar Stock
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
            <label className="block text-gray-700 mb-2">Producto *</label>
            <select
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="producto_id"
              value={formData.producto_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar producto</option>
              {productos.map(producto => (
                <option key={producto.id} value={producto.id}>
                  {producto.nombre} (Stock actual: {producto.stock})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Nuevo Stock *</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="nuevo_stock"
              type="number"
              placeholder="0"
              min="0"
              value={formData.nuevo_stock}
              onChange={handleChange}
              required
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 mt-4 disabled:opacity-50"
          >
            {loading ? 'Actualizando...' : 'Actualizar Stock'}
          </button>
        </form>
      </div>
    </div>
  );
}