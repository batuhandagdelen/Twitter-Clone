import React, { useState } from "react";
import {
  AiOutlineEye as Show,
  AiOutlineEyeInvisible as Hide,
} from "react-icons/ai";

const PasswordInput = () => {
  const [isShow, setIsShow] = useState(false);

  return (
    <div>
      <label htmlFor="password">Şifre</label>

      <div className="relative">
        <input
          type={isShow ? "text" : "password"}
          className="input"
          name="password"
        />

        <button
          onClick={() => setIsShow(!isShow)}
          type="button"
          className="absolute end-3 top-[50%] translate-y-[-40%] text-zinc-700 text-xl cursor-pointer"
        >
          {isShow ? <Hide /> : <Show />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
