import { IoImageOutline as Image } from "react-icons/io5";
import { MdOutlineGifBox as Gif } from "react-icons/md";
import { FaRegSmile as Smile } from "react-icons/fa";
import Loader from "../loader";

const FormActions = ({ isLoading, handleImageChange, fileInputRef }) => {
  return (
    <div className="flex  items-center justify-between">
      <div className="flex gap-4 text-xl text-tw-blue">
        {/* resim ekleme butonu */}
        <button className="form-icon" type="button">
          <label htmlFor="image">
            <Image />
          </label>
          <input
            onChange={handleImageChange}
            ref={fileInputRef}
            type="file"
            id="image"
            name="image"
            className="hidden"
          />
        </button>

        <button className="form-icon" type="button">
          <Gif />
        </button>
        <button className="form-icon" type="button">
          <Smile />
        </button>
      </div>

      <button type="submit" className="submit-button">
        {isLoading ? <Loader /> : "Gönder"}
      </button>
    </div>
  );
};

export default FormActions;
