import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { data } = error.response;
      
      if (data.errors) {
        const err = new Error(data.message || 'Error de validación');
        (err as any).fieldErrors = data.errors;
        throw err;
      }
      
      throw new Error(data.error || data.message || 'Error en la solicitud');
    }
    
    if (error.request) {
      throw new Error('No se pudo conectar con el servidor');
    }
    
    throw new Error(error.message || 'Error desconocido');
  }
);

export { api };