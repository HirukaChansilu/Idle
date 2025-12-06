import { createContext } from "react";

interface AuthContextType {
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setLoading: (state: boolean) => void;
  login: (code: string) => Promise<void>;
  logout: () => void;
  getValidToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default AuthContext;
