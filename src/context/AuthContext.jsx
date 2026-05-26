import { createContext, useContext, useEffect, useState } from "react";
import { CREDENTIALS, USERS } from "../data/staticData";

const AuthContext = createContext(null);

function loadStoredUser() {
  try {
    const raw = localStorage.getItem("rfidUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser);

  useEffect(() => {
    if (user) {
      localStorage.setItem("rfidUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("rfidUser");
    }
  }, [user]);

  const login = (username, password) => {
    const adminCred = CREDENTIALS.admin;
    const staffCred = CREDENTIALS.staff;
    let found = null;
    if (username === adminCred.username && password === adminCred.password) {
      found = USERS.find(u => u.id === adminCred.userId);
    } else if (username === staffCred.username && password === staffCred.password) {
      found = USERS.find(u => u.id === staffCred.userId);
    }
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
