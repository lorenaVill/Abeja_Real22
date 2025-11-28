import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS, getSimpleHeaders } from '../config/api';

export default function RegistrarCliente() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: ''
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

  console.log("=" * 40);
  console.log("📤 FRONTEND - DATOS A ENVIAR:");
  console.log("=" * 40);
  console.log("FormData original:", formData);
  
  const datosAEnviar = {
    nombre: formData.nombre.trim(),
    email: formData.email.trim() || null,
    telefono: formData.telefono.trim() || null,
    direccion: formData.direccion.trim() || null
  };
  
  console.log("Datos procesados para enviar:", datosAEnviar);
  console.log("JSON a enviar:", JSON.stringify(datosAEnviar));
  console.log("URL:", API_ENDPOINTS.clientes);
  console.log("Headers:", getAuthHeaders());
  console.log("=" * 40);



    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:5000/api/clientes/', {
        method: 'POST',
        headers: getSimpleHeaders(),
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          email: formData.email.trim() || null,
          telefono: formData.telefono.trim() || null,
          direccion: formData.direccion.trim() || null
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Cliente registrado exitosamente');
        setFormData({ nombre: '', email: '', telefono: '', direccion: '' });
      } else {
        setError(data.error || 'Error al registrar cliente');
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
          Registrar Cliente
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
            <label className="block text-gray-700 mb-2">Nombre completo *</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="nombre"
              placeholder="Nombre del cliente"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Correo electrónico</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="email"
              type="email"
              placeholder="cliente@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Teléfono</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="telefono"
              placeholder="Número de teléfono"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Dirección</label>
            <textarea 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              name="direccion"
              placeholder="Dirección del cliente"
              rows="3"
              value={formData.direccion}
              onChange={handleChange}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 mt-4 disabled:opacity-50"
          >
            {loading ? 'Registrando...' : 'Registrar Cliente'}
          </button>
        </form>
      </div>
    </div>
  );
}