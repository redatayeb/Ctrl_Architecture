import axios from 'axios';

const api = axios.create({
    // baseURL removed to use relative paths (proxied by Vite)
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
