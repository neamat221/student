import { createContext, useContext, useState } from "react";
import { getCurrentUser, login as apiLogin, logout as apiLogout, signup as apiSignup } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());

  function login(email, password) {
    const result = apiLogin(email, password);
    if (result.error) return result;
    setUser(result.user);
    return result;
  }

  function signup(name, email, password) {
    const result = apiSignup(name, email, password);
    if (result.error) return result;
    setUser(result.user);
    return result;
  }

  function logout() {
    apiLogout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
