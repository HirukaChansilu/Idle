import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";

import useAuth from "../hooks/useAuth";

import { Loader } from "../Components/Loader";
import { BasePage } from "../Components/BasePage";

export default function Auth() {
  const authContext = useAuth();

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const code = searchParams.get("code");

    const fetchToken = async () => {
      if (code) {
        await authContext.login(code).then(() => {
          navigate("/");
        });
      } else {
        navigate("/");
      }
    };

    fetchToken();
  }, [authContext, navigate, searchParams]);

  return (
    <BasePage>
      <Loader />
    </BasePage>
  );
}
