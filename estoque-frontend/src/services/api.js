// src/services/api.js
import axios from 'axios';

// Configura o endereço base da nossa API Node.js
const api = axios.create({
    baseURL: 'http://localhost:3000/api'
});

export default api;