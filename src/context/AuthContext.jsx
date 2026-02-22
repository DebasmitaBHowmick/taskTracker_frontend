import { createContext, useContext, useState } from "react";
import { loginUser } from "../services/api";

// Create context
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Store logged-in user
  const [user, setUser] = useState(null);


  const login = async (credentials) => {
  const data = await loginUser(credentials);
  // Save token
  localStorage.setItem("token", data.token);
  
  // Decode user from token OR fetch /me
  const decoded = JSON.parse(atob(data.token.split(".")[1]));

  setUser({
    id: decoded.id,
    role: decoded.role
  });

  return data;
};

 
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider  value={{ user, login, logout, isAdmin: user?.role === "ADMIN",}} >
      {children}
    </AuthContext.Provider>
  );
}


export const useAuth = () => {
  return useContext(AuthContext);
};