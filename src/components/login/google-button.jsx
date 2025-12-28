import React from "react";
import { auth, provider } from "../../firebase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const GoogleButton = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    signInWithPopup(auth, provider).then(() => navigate("/feed"));
  };
  return (
    <button
      type="button"
      onClick={handleLogin}
      className=" flex items-center gap-x-3 bg-white justify-center text-black py-2 px-10 rounded-full hover:bg-gray-200 whitespace-nowrap transition cursor-pointer"
    >
      <img src="/google-logo.png" alt="google" className="h-5" />
      <span>Google ile Giriş Yap</span>
    </button>
  );
};

export default GoogleButton;
