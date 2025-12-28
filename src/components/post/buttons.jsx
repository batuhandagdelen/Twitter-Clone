import React from "react";
import { FaHeart, FaRegComment, FaRegHeart, FaRetweet } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";
import { auth, db } from "../../firebase";
import { arrayRemove, arrayUnion, doc, updateDoc } from "firebase/firestore";
const Buttons = ({ tweet }) => {
  // aktif kullanıcı tweet i likeladı mı
  const isLiked = tweet.likes.includes(auth.currentUser.uid);

  // like butonuna tıklanınca
  const toggleLike = async () => {
    // güncellenecek elememanın referansını al

    const docRef = doc(db, "tweets", tweet.id);

    //like'ladıysa kullanıcının id sini diziden kaldır likelamadıysa ekle

    await updateDoc(docRef, {
      likes: isLiked
        ? arrayRemove(auth.currentUser.uid)
        : arrayUnion(auth.currentUser.uid),
    });
  };

  return (
    <div className="flex items-center justify-between">
      <button className="post-icon hover:text-blue-400 hover:bg-blue-400/20 ">
        <FaRegComment />
      </button>
      <button className="post-icon  hover:text-green-400 hover:bg-green-400/20">
        <FaRetweet />
      </button>
      <button
        onClick={toggleLike}
        className={`post-icon  hover:text-pink-400 hover:bg-pink-400/20 flex gap-1 items-center relative ${
          isLiked && "text-pink-500"
        } `}
      >
        {isLiked ? <FaHeart /> : <FaRegHeart />}

        <span className="absolute -end-1 w-3">{tweet.likes.length}</span>
      </button>
      <button className="post-icon  hover:text-blue-400 hover:bg-blue-400/20">
        <FaShareNodes />
      </button>
    </div>
  );
};

export default Buttons;
