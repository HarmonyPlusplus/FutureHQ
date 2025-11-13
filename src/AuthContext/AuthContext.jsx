import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  const fetchProfile = async (token, username = null) => {
    try {
      const currentUser = username || user?.username;
      if (!currentUser) {
        console.error("No username available for profile fetch");
        return;
      }

      const response = await axios.get(
        `https://titusukpono.pythonanywhere.com/users/me/`, 
        {
          headers: { Authorization: `Token ${token}` },
        }
      );
      

      setProfile(response.data);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  useEffect(() => {
    const restoreSession = async () => {
      const storedUser = localStorage.getItem("user");
      const storedToken = localStorage.getItem("token");

      if (storedUser && storedToken) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser({ ...parsedUser, token: storedToken });
          axios.defaults.headers.common["Authorization"] = `Token ${storedToken}`;
    
          await fetchProfile(storedToken, parsedUser.username);
        } catch (error) {
          console.error("Error restoring session:", error);
          localStorage.removeItem("user");
          localStorage.removeItem("token");
        }
      }
      setInitializing(false);
    };

    restoreSession();
  }, []);

  // Login - 
  const login = async (username, password) => {
    setLoading(true);
    try {
      const res = await axios.post(
        "https://titusukpono.pythonanywhere.com/user/login",
        { username, password }
      );
      const token = res.data.key;
      
      const newUser = { 
        username: res.data.username, 
        token,
        id: res.data.id, 
        email: res.data.email 
      };

      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Token ${token}`;
      setUser(newUser);

      await fetchProfile(token, username);
      return { success: true };
    } catch (err) {
      console.error("Login failed:", err);
      const errorMessage = err.response?.data?.message || "Invalid username or password.";
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Signup 
  const signup = async (email, username, password) => {
    setLoading(true);
    try {
      const res = await axios.post(
        "https://titusukpono.pythonanywhere.com/user/register",
        { email, username, password }
      );
      const token = res.data.key;
      const newUser = { 
        username: res.data.username, 
        token,
        id: res.data.id, 
        email: res.data.email 
      };

      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Token ${token}`;
      setUser(newUser);

      await fetchProfile(token, username);
      return { success: true };
    } catch (err) {
      console.error("Signup failed:", err);
      const errorMessage = err.response?.data?.message || "Signup failed. Try again.";
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
  };

  
  const value = {
    user,
    setUser,
    profile,
    setProfile,
    loading,
    setLoading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  if (initializing) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">
        Restoring session...
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};