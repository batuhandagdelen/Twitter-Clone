import React from "react";

const TextArea = () => {
  return (
    <textarea
      name="text"
      placeholder="Neler Oluyor?"
      className="w-full mb-2 md:text-lg text-zinc-300 outline-none resize-y min-h-10 max-h-75"
    ></textarea>
  );
};

export default TextArea;
