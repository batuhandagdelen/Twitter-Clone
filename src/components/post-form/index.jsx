import React, { useRef, useState } from "react";
import UserAvatar from "./user-avatar";
import TextArea from "./text-area";
import FormActions from "./form-actions";
import { toast } from "react-toastify";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import Preview from "./preview";
import uploadFile from "../../firebase/uploadFile";

const PostForm = ({ user }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  // form gönderilince
  const handleSubmit = async (e) => {
    e.preventDefault();

    // inputlardaki verileri al
    const text = e.target.text.value;
    const file = e.target.image.files[0];

    // eğer hiçbirşey yoksa bildirim gönder

    if (!text.trim() && !file)
      return toast.warning("Lütfen içeriği belirleyiniz");

    // tweet i koleksiyona kaydet

    try {
      setIsLoading(true);

      // resmi storage a kaydet

      const fileUrl = await uploadFile(file);

      // koleksiyonun referansını alma
      const collectionRef = collection(db, "tweets");

      // belgeyi  koleksiyona kaydet

      await addDoc(collectionRef, {
        content: { text, image: fileUrl },
        likes: [],
        isEdited: false,
        user: { id: user.uid, name: user.displayName, photo: user.photoURL },
        createdAt: serverTimestamp(),
      });

      // bildirim gönder

      toast.success("Tweet gönderildi");
      e.target.reset();
      setPreview(null);
    } catch (error) {
      toast.error("Hata" + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // resim değişince çalışacak fonksiyon
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  // ön izlemeyi iptal etme

  const cancelPreview = () => {
    // ön izlemeyi kaldır

    setPreview(null);

    // file inputtaki seçilen resmi kaldır
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  return (
    <div className="flex gap-5 border-b border-tw-gray p-4 ">
      <UserAvatar photo={user.photoURL} name={user.displayName} />

      <form onSubmit={handleSubmit} className="w-full pt-1">
        <TextArea />

        <Preview url={preview} cancelPreview={cancelPreview} />

        <FormActions
          isLoading={isLoading}
          handleImageChange={handleImageChange}
          fileInputRef={fileInputRef}
        />
      </form>
    </div>
  );
};

export default PostForm;
