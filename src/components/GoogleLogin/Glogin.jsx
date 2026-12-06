/* eslint-disable */
import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { useToast } from "@chakra-ui/react";
import GoogleIcon from "./GoogleIcon";
import { loginWithGoogle } from "../../api/loginWithGoogle";
import useAuth from "../../hooks/useAuth";

const Glogin = ({ setJustLoggedInWithGoogle }) => {
  const { decodeTokens } = useAuth();
  const toast = useToast();

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const res = await loginWithGoogle(tokenResponse.access_token);
      if (setJustLoggedInWithGoogle && res?.is_new_user) {
        setJustLoggedInWithGoogle(true);
      }
      decodeTokens(res || { response: "Empty response from server" });
    },
    onError: (errorResponse) => {
      toast({
        title: "Google Login Failed",
        description: errorResponse?.error_description || errorResponse?.error || "Unable to sign in with Google.",
        position: "top",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    },
  });

  return (
    <div
      onClick={() => login()}
      className="flex items-center justify-center w-full bg-transparent p-2 text-white rounded-lg cursor-pointer hover:bg-[#58cdff] font-opensans border border-[#58cdff]"
    >
      {/* Google Icon */}
      <div className="mr-4">
        <GoogleIcon />
      </div>
      {/* Text */}
      <div className="font-head font-bold text-sm ml-0">CONTINUE WITH GOOGLE</div>
    </div>
  );
};

export default Glogin;
