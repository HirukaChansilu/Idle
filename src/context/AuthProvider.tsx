import { useCallback, useEffect, useState, type ReactNode } from "react";

import useMesh from "../hooks/useMesh";
import type { TokenResponse, UserData } from "../lib/types";
import {
  clearTokenCookie,
  getTokenCookie,
  setTokenCookie,
} from "../lib/cookieManager";
import { getTokensWithCode, refreshTokens } from "../lib/auth";
import { getUserData } from "../lib/api";

import AuthContext from "./AuthContext";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const mesh = useMesh();

  const [tokens, setTokens] = useState<TokenResponse | null>(() =>
    getTokenCookie()
  );
  const [userData, setUserData] = useState<UserData | null>(null);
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
  }, [updateTokens, mesh]);

  const setLoading = (state: boolean) => {
    setIsLoading(state);
  };

  const getValidToken = useCallback(async () => {
    if (!tokens) return null;

    console.log(
      "Got token",
      tokens,
      "expires at: ",
      new Date(tokens.expiresAt),
      "inside getvalidtoken"
    );

    if (Date.now() > tokens.expiresAt - 10000 && tokens.refreshToken) {
      updateTokens(null);

      console.log("Token expired, refreshing...");
      const newTokens = await refreshTokens(
        tokens.refreshToken,
        tokens.expiresAt
      );

      updateTokens(newTokens);
      return newTokens.accessToken;
    }

    console.log("Token is still valid:", tokens.accessToken);
    return tokens.accessToken;
  }, [tokens, updateTokens]);

  useEffect(() => {
    if (!tokens) return;

    const interval = setTimeout(() => {
      getValidToken().catch((err) => {
        console.error("Error getting valid token in interval:", err);
      });
    }, tokens.expiresAt - new Date().getTime() - 10000);

    return () => clearTimeout(interval);
  }, [getValidToken, tokens]);

  useEffect(() => {
    const fetchUserData = async () => {
      const data = await getUserData();
      setUserData(data);
    };

    if (tokens && !userData) {
      fetchUserData().catch((err) => {
        console.error("Error fetching user data:", err);
      });
    }
  }, [tokens, userData]);

  return (
    <AuthContext.Provider
      value={{
        accessToken: tokens?.accessToken || null,
        isAuthenticated: !!tokens,
        isLoading,
        userData,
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
