const API_BASES = import.meta.env.VITE_API_URL
  ? [import.meta.env.VITE_API_URL]
  : ['', 'http://localhost:5050'];

const request = async (path, options = {}) => {
  let lastError;

  for (const baseUrl of API_BASES) {
    try {
      const response = await fetch(`${baseUrl}${path}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.error || 'Request failed. Please try again.');
      }

      return payload;
    } catch (error) {
      lastError = error;
    }
  }

  if (lastError?.message === 'Failed to fetch' || lastError instanceof TypeError) {
    throw new Error('Backend is not running. Start it with npm.cmd run dev:backend.');
  }

  throw lastError || new Error('Request failed. Please try again.');
};

export const api = {
  getMenu: () => request('/api/menu'),
  getPopularMenu: () => request('/api/menu/popular'),
  createOrder: (order) =>
    request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    }),
  sendContactMessage: (message) =>
    request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(message),
    }),
};
