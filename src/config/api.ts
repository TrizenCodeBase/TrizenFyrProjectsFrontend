// Centralized API configuration
// Automatically uses localhost in development, production URL in production

const getApiBaseUrl = (): string => {
  // If VITE_API_URL is explicitly set, use it
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  
  // In development mode, use localhost
  if (import.meta.env.DEV || import.meta.env.MODE === 'development') {
    return 'http://localhost:5000/api/v1';
  }
  
  // In production, use production URL
  return 'https://trizenfypcmsbackend.llp.trizenventures.com/api/v1';
};

export const API_BASE_URL = getApiBaseUrl();

// Log in development for debugging
if (import.meta.env.DEV) {
  console.log('🔧 API Base URL:', API_BASE_URL);
}

