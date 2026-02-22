import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


 //Helper function to extract readable error message

const handleError = (error) => {
  if (error.response) {
    // Backend responded with error
    return error.response.data?.message || "Server error";
  } else if (error.request) {
    // Request made but no response
    return "No response from server";
  } else {
    // Something else happened
    return error.message || "Unexpected error occurred";
  }
};

/* ===================== AUTH ===================== */

export const registerUser = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, data);
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

export const loginUser = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, data);
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

// TASKS 

export const getTasks = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/tasks`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

export const createTask = async (data, token) => {
  try {
    const response = await axios.post(`${API_URL}/tasks`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

export const updateTask = async (id, data, token) => {
  try {
    const response = await axios.put(`${API_URL}/tasks/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

export const deleteTask = async (id, token) => {
  try {
    const response = await axios.delete(`${API_URL}/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};