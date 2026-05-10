import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('staylux_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const mockUser = {
      id: '1',
      name: 'John Doe',
      email: email,
      avatar: 'https://i.pravatar.cc/100?img=1'
    };
    setUser(mockUser);
    localStorage.setItem('staylux_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const register = (name, email, password) => {
    const mockUser = {
      id: '1',
      name: name,
      email: email,
      avatar: 'https://i.pravatar.cc/100?img=1'
    };
    setUser(mockUser);
    localStorage.setItem('staylux_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('staylux_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}