import React from "react";
import Modal from "./index";
import { useRef } from "react";
import { toast } from "react-toastify";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase";
const ResetModal = ({ isOpen, close }) => {
  const emailInputRef = useRef();

  // butona tıklanınca
  const handleClick = () => {
    // inputtaki email e erişme
    const email = emailInputRef.current.value;

    // eğer inputta biirleş yoksa fonksiyonu durdur ve bildirim gönder

    if (!email.trim()) return toast.warning("Lütfen mail adresinizi giriniz");

    // şifre sıfırlama maili gönder
    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.info("Mailinize şifre sıfırlama bağlantısı gönderildi");

        close();
      })
      .catch(() => {
        toast.error("Mail gönderilemedi");
      });
  };

  return (
    <Modal isOpen={isOpen} close={close}>
      <div className="flex flex-col mx-auto gap-3 max-w-[350px] mt-5">
        <h1 className="text-3xl ">Şifreni mi unuttun?</h1>
        <p className="text-zinc-400">
          Email adresine bir şifre sıfırlama bağlantısı gönderilecek
        </p>
        <input
          ref={emailInputRef}
          type="email"
          placeholder="mailinizi giriniz"
          className="input mt-10"
        />

        <button
          onClick={handleClick}
          type="button"
          className="bg-white text-black rounded-full py-1 mt-8 hover:bg-gray-300 transition cursor-pointer"
        >
          Şifre sıfırlama maili gönder
        </button>

        <button
          onClick={close}
          type="button"
          className="bg-zinc-500 hover:bg-zinc-600 text-white rounded-full mt-3 py-1 cursor-pointer"
        >
          İptal
        </button>
      </div>
    </Modal>
  );
};

export default ResetModal;
