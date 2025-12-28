import React from "react";

const SubmitButton = ({ isLoginMode }) => {
  return (
    <button
      type="submit"
      className="bg-white text-black rounded-full p-1 font-bold mt-10 transition hover:bg-gray-300 "
    >
      {isLoginMode ? "Giriş Yap" : " Kaydol"}
    </button>
  );
};

export default SubmitButton;
