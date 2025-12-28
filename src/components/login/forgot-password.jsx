import React, { useState } from "react";
import ResetModal from "../modal/reset-modal";

const ForgotPassword = ({ isLoginMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!isLoginMode) return <div className="h-7 w-1" />;
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        type="button"
        className="text-end text-sm text-gray-500 mt-2 hover:text-gray-400 cursor-pointer"
      >
        Şifreni mi unuttun?
      </button>

      <ResetModal isOpen={isOpen} close={() => setIsOpen(false)} />
    </>
  );
};

export default ForgotPassword;
