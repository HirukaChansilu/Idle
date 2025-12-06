import {
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { TokenResponse } from "../lib/types";
import {
  clearTokenCookie,
  getTokenCookie,
  setTokenCookie,
} from "../lib/cookieManager";
import { getTokensWithCode, refreshTokens } from "../lib/auth";

import AuthContext from "./AuthContext";
import MeshContext from "./MeshContext";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const mesh = useContext(MeshContext)!;

  const [tokens, setTokens] = useState<TokenResponse | null>(() =>
    getTokenCookie()
  );
  const [isLoading, setIsLoading] = useState(false);

  const updateTokens = useCallback((newTokens: TokenResponse | null) => {
    setTokens(newTokens);

    if (newTokens) {
      setTokenCookie(newTokens);
    } else {
      clearTokenCookie();
    }
  }, []);

  const login = async (code: string) => {
    const tokens = await getTokensWithCode(code).catch((err) => {
      console.error("Error during login:", err.response.data);
      throw err;
    });

    updateTokens(tokens);
  };

  const logout = useCallback(() => {
    updateTokens(null);
    mesh.clearColors();
    window.location.href = "/";
  }, [updateTokens, mesh]);

  const setLoading = (state: boolean) => {
    setIsLoading(state);
  };

  const getValidToken = useCallback(async () => {
    if (!tokens) return null;

    if (Date.now() > tokens.expiresAt - 10000 && tokens.refreshToken) {
      const newTokens = await refreshTokens(tokens.refreshToken).catch(
        (err) => {
          console.error("Error refreshing tokens:", err.response.data);
          clearTokenCookie();
          logout();
          throw err;
        }
      );

      updateTokens(newTokens);
      return newTokens.accessToken;
    }

    return tokens.accessToken;
  }, [logout, tokens, updateTokens]);

  useEffect(() => {
    if (!tokens) return;

    const interval = setTimeout(() => {
      getValidToken().catch((err) => {
        console.error("Error getting valid token in interval:", err);
      });
    }, tokens.expiresAt - new Date().getTime() - 10000);

    return () => clearTimeout(interval);
  }, [getValidToken, tokens]);

  return (
    <AuthContext.Provider
      value={{
        accessToken: tokens?.accessToken || null,
        isAuthenticated: !!tokens,
        isLoading,
        setLoading,
        login,
        logout,
        getValidToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
