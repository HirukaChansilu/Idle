import { createContext } from "react";
import type { UserData } from "../lib/types";

interface AuthContextType {
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  userData: UserData | null;
  setLoading: (state: boolean) => void;
  login: (code: string) => Promise<void>;
  logout: () => void;
  getValidToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default AuthContext;
