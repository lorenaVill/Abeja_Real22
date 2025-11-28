// Crea un componente TestConexion.jsx
import { useState } from 'react';

export default function TestConexion() {
  const [result, setResult] = useState('');

  const testConexion = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@test.com', password: 'test' })
      });
      
      const data = await response.json();
      setResult(`Status: ${response.status}, Data: ${JSON.stringify(data)}`);
    } catch (error) {
      setResult(`Error: ${error.message}`);
    }
  };

  return (
    <div>
      <button onClick={testConexion}>Probar Conexión</button>
      <pre>{result}</pre>
    </div>
  );
}