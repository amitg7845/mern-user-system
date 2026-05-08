import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("/api/auth/refresh", {
          withCredentials: true, //it tells the browser to include cookies (like your refreshToken) in cross-origin requests same as (credentials: "include")
        });
        console.log(res.data);
        setAuth({
          accessToken: res.data.accessToken,
          role: res.data.user.role,
          email: res.data.user.email,
        });
      } catch (error) {
        console.log("error AT AUTHCONTEXT", error);

        setAuth(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
// eslint-disable-next-line
export const useAuth = () => useContext(AuthContext);
