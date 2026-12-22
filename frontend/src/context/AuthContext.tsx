import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { AuthContextType, RegisterData, User } from "../types/auth";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../services/authService";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());
  const [isAuthenticated, setIsAuthenticated] = useState(user !== null);

  async function login(email: string, password: string): Promise<User> {
    const loggedInUser = await loginUser({ email, password });
    setUser(loggedInUser);
    setIsAuthenticated(true);
    return loggedInUser;
  }

  async function register(registerData: RegisterData): Promise<User> {
    return registerUser(registerData);
  }

  function logout(): void {
    logoutUser();
    setUser(null);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
