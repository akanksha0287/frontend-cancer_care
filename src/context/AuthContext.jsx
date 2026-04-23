import { createContext, useState } from "react";

// ✅ CREATE CONTEXT
export const AuthContext = createContext();

// ✅ PROVIDER
const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("patient")) || null
  );

  const login = (data) => {
    // 🔥 SAVE FULL USER (with token)
    localStorage.setItem("patient", JSON.stringify(data));
    localStorage.setItem("user", "loggedIn");

    setUser(data);
  };

  const logout = () => {
    // 🔥 REMOVE EVERYTHING
    localStorage.removeItem("user");
    localStorage.removeItem("patient");

    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;