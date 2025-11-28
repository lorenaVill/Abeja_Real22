const API_BASE_URL = 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    register: `${API_BASE_URL}/auth/register`,
    profile: `${API_BASE_URL}/auth/profile`
  },
  clientes: `${API_BASE_URL}/clientes/`,
  productos: `${API_BASE_URL}/productos/`,
  pedidos: `${API_BASE_URL}/pedidos/`,
  inventario: {
    updateStock: `${API_BASE_URL}/inventario/actualizar-stock`,
    historial: `${API_BASE_URL}/inventario/historial`
  }
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  console.log("Token siendo enviado: ", token); // Para debug
  const headers = {
    'Content-Type': 'application/json'
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

export const getSimpleHeaders = () => {
  return {
    'Content-Type': 'application/json'
  };
};