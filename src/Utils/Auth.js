// src/Utils/Auth.js

// Save user in LocalStorage
export const saveSession = (user) => {
  localStorage.setItem("userData", JSON.stringify(user));
};

// Get user from LocalStorage
export const getSession = () => {
  const user = localStorage.getItem("userData");
  return user ? JSON.parse(user) : null;
};

// Clear user from LocalStorage
export const clearSession = () => {
  localStorage.removeItem("userData");
};
