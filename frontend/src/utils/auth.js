import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const processSessionId = async (sessionId) => {
  try {
    const response = await axios.post(
      `${API}/auth/session`,
      {},
      {
        headers: {
          'X-Session-ID': sessionId
        },
        withCredentials: true
      }
    );
    return response.data;
  } catch (error) {
    console.error('Session processing error:', error);
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await axios.get(`${API}/auth/me`, {
      withCredentials: true
    });
    return response.data;
  } catch (error) {
    return null;
  }
};

export const logout = async () => {
  try {
    await axios.post(`${API}/auth/logout`, {}, {
      withCredentials: true
    });
  } catch (error) {
    console.error('Logout error:', error);
  }
};

export const getAuthUrl = (redirectPath = '/dashboard') => {
  const redirectUrl = `${window.location.origin}${redirectPath}`;
  return `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
};
