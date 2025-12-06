// Save login data
export const saveAuth = (token, role, userId, fullName) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
  localStorage.setItem("userId", userId);
  localStorage.setItem("fullName", fullName);
};

// Get token
export const getToken = () => {
  return localStorage.getItem("token");
};

// Get current user ID
export const getUserId = () => {
  return localStorage.getItem("userId");
};

// Get role
export const getRole = () => {
  return localStorage.getItem("role");
};

// Logout
export const logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};
