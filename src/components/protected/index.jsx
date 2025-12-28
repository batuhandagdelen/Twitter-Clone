import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../../firebase";
import PageLoader from "../loader/page-loader";
const Protected = () => {
  const [user, setUser] = useState(undefined);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (activeUser) => setUser(activeUser));

    // kullanıcı sayfadan ayrılınca aboneliği sonlandır

    return () => unsub();
  }, []);

  // oturum verisi gelene kadar loader renderla

  if (user === undefined) return <PageLoader />;

  // eğer kullanıcının oturumu kapalıysa veya emaili doğrulanmamıssa login e yönlendir

  if (user === null || user.emailVerified === false) {
    if (user && user.emailVerified === false)
      toast.info("Mailinizi doğrulayın");

    //  logine yönlendir

    return <Navigate to="/" replace />;
  }

  // kullanıcının oturumu açıksa sayfayı göster
  return <Outlet context={user} />;
};

export default Protected;
