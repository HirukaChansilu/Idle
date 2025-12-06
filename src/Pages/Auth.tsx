import { useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";

import AuthContext from "../context/AuthContext";

export default function Auth() {
  const authContext = useContext(AuthContext)!;

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const code = searchParams.get("code");
    if (code) {
      authContext.login(code).then(() => {
        navigate("/");
      });
    } else {
      navigate("/");
    }
  }, [authContext, navigate, searchParams]);

  return <div></div>;
}
