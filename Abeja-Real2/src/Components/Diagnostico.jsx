// src/components/Diagnostico.jsx
import { useEffect, useState } from 'react';
import { API_ENDPOINTS, getAuthHeaders } from '../config/api';

export default function Diagnostico() {
  const [diagnostico, setDiagnostico] = useState('');

  const hacerDiagnostico = async () => {
    const token = localStorage.getItem('token');
    const usuario = localStorage.getItem('usuario');
    
    let info = `🔍 DIAGNÓSTICO:\n`;
    info += `Token: ${token ? '✅ Presente' : '❌ Ausente'}\n`;
    info += `Usuario: ${usuario || '❌ No logueado'}\n\n`;

    // Probar endpoint de productos
    try {
      info += `📦 Probando /api/productos...\n`;
      const response = await fetch(API_ENDPOINTS.productos, {
        headers: getAuthHeaders()
      });
      info += `Status: ${response.status}, OK: ${response.ok}\n`;
      
      if (response.ok) {
        const data = await response.json();
        info += `Productos encontrados: ${data.productos?.length || 0}\n`;
      } else {
        const error = await response.json();
        info += `Error: ${JSON.stringify(error)}\n`;
      }
    } catch (error) {
      info += `❌ Exception: ${error.message}\n`;
    }

    setDiagnostico(info);
  };

  useEffect(() => {
    hacerDiagnostico();
  }, []);

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Diagnóstico de Conexión</h2>
      <button 
        onClick={hacerDiagnostico}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Re-probar
      </button>
      <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">
        {diagnostico}
      </pre>
    </div>
  );
}