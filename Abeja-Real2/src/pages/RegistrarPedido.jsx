import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS, getAuthHeaders } from '../config/api';

export default function RegistrarPedido() {
  const [formData, setFormData] = useState({
    cliente_id: '',
    productos: [{ producto_id: '', cantidad: 1 }]
  });
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    cargarClientes();
    cargarProductos();
  }, []);

  const cargarClientes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API_ENDPOINTS.clientes, {
        headers: getAuthHeaders()
      });
      
      if (response.ok) {
        const data = await response.json();
        setClientes(data.clientes);
      }
    } catch (err) {
      console.error('Error cargando clientes:', err);
    }
  };

  const cargarProductos = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API_ENDPOINTS.productos, {
        headers: getAuthHeaders()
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

  const handleProductoChange = (index, field, value) => {
    const nuevosProductos = [...formData.productos];
    nuevosProductos[index][field] = value;
    setFormData({
      ...formData,
      productos: nuevosProductos
    });
  };

  const agregarProducto = () => {
    setFormData({
      ...formData,
      productos: [...formData.productos, { producto_id: '', cantidad: 1 }]
    });
  };

  const removerProducto = (index) => {
    const nuevosProductos = formData.productos.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      productos: nuevosProductos
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    const token = localStorage.getItem('token');

    try {
      const response = await fetch(API_ENDPOINTS.pedidos, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          cliente_id: parseInt(formData.cliente_id),
          productos: formData.productos.map(p => ({
            producto_id: parseInt(p.producto_id),
            cantidad: parseInt(p.cantidad)
          }))
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Pedido registrado exitosamente. ID: ${data.pedido_id}, Total: $${data.total}`);
        setFormData({
          cliente_id: '',
          productos: [{ producto_id: '', cantidad: 1 }]
        });
      } else {
        setError(data.error || 'Error al registrar pedido');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-20 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <button
          onClick={() => navigate('/')}
          className="mb-4 text-amber-600 hover:text-amber-700 font-semibold flex items-center"
        >
          ← Volver al Inicio
        </button>
        
        <h1 className="text-3xl font-bold text-center mb-6 text-amber-700">
          Registrar Pedido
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
            <label className="block text-gray-700 mb-2">Cliente *</label>
            <select
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="cliente_id"
              value={formData.cliente_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar cliente</option>
              {clientes.map(cliente => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre} {cliente.email ? `(${cliente.email})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Productos *</label>
            {formData.productos.map((producto, index) => (
              <div key={index} className="flex gap-2 mb-3">
                <select
                  className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  value={producto.producto_id}
                  onChange={(e) => handleProductoChange(index, 'producto_id', e.target.value)}
                  required
                >
                  <option value="">Seleccionar producto</option>
                  {productos.map(prod => (
                    <option key={prod.id} value={prod.id}>
                      {prod.nombre} - ${prod.precio} (Stock: {prod.stock})
                    </option>
                  ))}
                </select>
                <input
                  className="w-24 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  type="number"
                  min="1"
                  placeholder="Cant."
                  value={producto.cantidad}
                  onChange={(e) => handleProductoChange(index, 'cantidad', e.target.value)}
                  required
                />
                {formData.productos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removerProducto(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={agregarProducto}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              + Agregar otro producto
            </button>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 mt-4 disabled:opacity-50"
          >
            {loading ? 'Registrando...' : 'Registrar Pedido'}
          </button>
        </form>
      </div>
    </div>
  );
}