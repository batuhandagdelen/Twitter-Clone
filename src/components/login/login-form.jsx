import React, { useState } from "react";
import EmailInput from "./email-input";
import PasswordInput from "./password-input";
import ForgotPassword from "./forgot-password";
import SubmitButton from "./submit-button";
import AuthToggle from "./auth-toggle";
import { auth } from "../../firebase";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const [isLoginMode, setIsLoginMode] = useState(true);

  //form gönderilince
  const handleSubmit = async (e) => {
    e.preventDefault();

    //formdaki verilere eriş

    const formData = new FormData(e.target);

    const { email, password } = Object.fromEntries(formData.entries());

    try {
      if (isLoginMode) {
        // giriş yapma modundaysak
        const res = await signInWithEmailAndPassword(auth, email, password);

        // mail doğrulanmamış ise bildirim gönder
        if (!res.user.emailVerified) {
          return toast.warning("Lütfen mailinizi doğrulayın");
        }

        // mail doğrulanmışsa anasaydaya yönlendir
        navigate("/feed");
        toast.success("Hesaba giriş yapıldı");
      } else {
        // kayıt olma modundaysak

        const res = await createUserWithEmailAndPassword(auth, email, password);

        // doğrulama epostası gönder
        await sendEmailVerification(res.user);

        // giriş yapma moduna geç
        setIsLoginMode(true);

        // bildirim gönder
        toast.info("Mailinize doğrulama epostası gönderildi");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <EmailInput />
      <PasswordInput />
      <ForgotPassword isLoginMode={isLoginMode} />
      <SubmitButton isLoginMode={isLoginMode} />
      <AuthToggle isLoginMode={isLoginMode} setIsLoginMode={setIsLoginMode} />
    </form>
  );
};

export default LoginForm;
