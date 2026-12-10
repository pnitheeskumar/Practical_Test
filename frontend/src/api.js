const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('admin_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export const api = {
  login: (username, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  getProducts: () => request('/products'),

  createProduct: (product) =>
    request('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    }),

  updateProduct: (id, product) =>
    request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    }),

  deleteProduct: (id) =>
    request(`/products/${id}`, {
      method: 'DELETE',
    }),
};

export const DEMO_IMAGES = [
  { label: 'Headphones', url: '/demo-images/headphones.svg' },
  { label: 'Smartwatch', url: '/demo-images/smartwatch.svg' },
  { label: 'Keyboard', url: '/demo-images/keyboard.svg' },
  { label: 'Desk Lamp', url: '/demo-images/lamp.svg' },
  { label: 'Camera', url: '/demo-images/camera.svg' },
  { label: 'Speaker', url: '/demo-images/speaker.svg' },
];
