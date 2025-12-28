import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import Loader from "../loader";
import Post from "../post";
const PostList = () => {
  const [tweets, setTweets] = useState(undefined);

  // sayfa yüklenince
  useEffect(() => {
    // koleksiyonun referansını al
    const collectionRef = collection(db, "tweets");

    // sorgu ayarları
    const q = query(collectionRef, orderBy("createdAt", "desc"));

    // koleksiyona abone ol
    const unsub = onSnapshot(q, (snapshot) => {
      // belgeleri geçici olarak bir dizide tut
      const temp = [];

      snapshot.docs.forEach((doc) => temp.push({ id: doc.id, ...doc.data() }));

      // tweetleri state e aktar
      setTweets(temp);
    });

    // component ekrandan ayrılınca aboneliği durdur
    return () => unsub();
  }, []);

  // tweetler yükleniyorken loader renderla
  if (tweets === undefined) return <Loader designs="my-40" />;

  // hiç tweet yoksa
  if (tweets?.length === 0)
    return (
      <div className=" grid place-items-center my-40">
        <p className="text-zinc-400">Henüz hiç tweet atılmadı</p>
      </div>
    );

  // tweetler yüklendiyse
  return tweets.map((tweet, key) => <Post key={key} tweet={tweet} />);
};

export default PostList;
