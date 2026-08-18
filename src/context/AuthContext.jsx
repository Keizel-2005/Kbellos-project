import {
  createContext,
  useContext,
  useState
} from 'react';

const AuthContext = createContext();

const STORAGE_KEY = 'kb_auth';

export function AuthProvider({ children }) {

  const [isAuthenticated, setIsAuthenticated] = useState(() => {

    return localStorage.getItem(STORAGE_KEY) === 'true';

  });


  const login = (username, password) => {

    // Credenciales temporales del administrador

    if (
      username === 'admin' &&
      password === 'kbellos123'
    ) {

      localStorage.setItem(
        STORAGE_KEY,
        'true'
      );

      setIsAuthenticated(true);

      return {
        success: true
      };

    }

    return {
      success: false,
      message: 'Correo o contraseña incorrectos.'
    };

  };


  const logout = () => {

    localStorage.removeItem(
      STORAGE_KEY
    );

    setIsAuthenticated(false);

  };


  return (

    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout
      }}
    >

      {children}

    </AuthContext.Provider>

  );

}


export function useAuth() {

  return useContext(AuthContext);

}