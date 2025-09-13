import axios from 'axios';

export const loginAdmin = async (formData) => {
  try {
    const response = await axios.post('http://localhost:5000/api/admin/signin', formData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Erreur de connexion');
  }
};

export const checkAuth = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    return { isAuthenticated: false }; // Return false instead of throwing
  }
  try {
    const response = await axios.get('http://localhost:5000/api/admin/check-auth', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('Check auth error:', error);
    return { isAuthenticated: false };
  }
};

export const logoutAdmin = async () => {
  const token = localStorage.getItem('token');
  localStorage.removeItem('token');
  localStorage.removeItem('admin');
  if (!token) {
    return { message: 'Déconnexion réussie.' };
  }
  try {
    const response = await axios.post('http://localhost:5000/api/admin/logout', {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('Logout error:', error);
    return { message: 'Déconnexion réussie.' }; // Proceed with logout even if request fails
  }
};