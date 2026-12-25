import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";


import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../api/authApi";



const AuthContext = createContext();



export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);



  const fetchUser = async () => {

    try {

      const data = await getCurrentUser();

      setUser(data.user);

    } catch (error) {

      setUser(null);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchUser();

  }, []);




  const register = async (userData) => {

    const data = await registerUser(userData);

    setUser(data.user);

    return data;

  };




  const login = async (userData) => {

    const data = await loginUser(userData);

    setUser(data.user);

    return data;

  };




  const logout = async () => {

    await logoutUser();

    setUser(null);

  };




  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};



export const useAuth = () => {

  return useContext(AuthContext);

};