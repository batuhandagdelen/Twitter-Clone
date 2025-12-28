import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { auth, db } from "../../firebase";
import deleteFromStorage from "../../firebase/deleteFile";
import { deleteDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import EditModal from "../modal/edit-modal";

const Dropdown = ({ tweet }) => {
  const [isOpen, setIsOpen] = useState(false);

  // tweet benim tweet'im mi?
  const isOwn = tweet.user.id === auth.currentUser.uid;

  // sil butonuna tıklanınca

  const handleDelete = async () => {
    if (!confirm("Silmek istediğinizden emin misiniz?")) return;

    try {
      // eğer tweet de resim varsa önce storagedan onu sil
      if (tweet.content.image) {
        await deleteFromStorage(tweet.content.image);
      }
      // silinecek elemanın referansını al

      const docRef = doc(db, "tweets", tweet.id);

      // dökümanı koleksiyondan kaldır
      await deleteDoc(docRef);

      // bildirim gönder
      toast.info("Tweet silindi");
    } catch (error) {
      toast.error("İşlem başarısız");
    }
  };

  // eğer tweet benim değilse dropdown gösterme
  if (!isOwn) return;

  return (
    <>
      <label className="popup z-99">
        <input type="checkbox" />
        <div className="burger" tabindex="0">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <nav className="popup-window">
          <legend>Eylemler</legend>
          <ul>
            <li>
              <button onClick={() => setIsOpen(true)}>
                <FaEdit />
                <span>Düzenle</span>
              </button>
            </li>
            <hr />
            <li>
              <button onClick={handleDelete}>
                <FaTrash />
                <span>Sil</span>
              </button>
            </li>
          </ul>
        </nav>
      </label>

      <EditModal isOpen={isOpen} close={() => setIsOpen(false)} tweet={tweet} />
    </>
  );
};

export default Dropdown;
