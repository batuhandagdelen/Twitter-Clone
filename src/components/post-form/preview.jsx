import React from "react";
import { IoMdClose } from "react-icons/io";

const Preview = ({ url, cancelPreview }) => {
  if (!url) return;
  return (
    <div className="relative mb-5">
      <button
        onClick={cancelPreview}
        className="absolute top-3 end-3 cursor-pointer text-2xl p-1 hover:bg-zinc-700 transition disabled:cursor-not-allowed bg-primary/90 rounded-lg"
        type="button"
      >
        <IoMdClose />
      </button>
      <img src={url} alt=" preview" className="rounded-xl" />
    </div>
  );
};

export default Preview;
