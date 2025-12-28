import { deleteObject, ref } from "firebase/storage";
import { storage } from ".";

const deleteFromStorage = async (imageUrl) => {
  // url yoksa durdur
  if (!imageUrl) return null;

  try {
    // url deki karakter kodlarını normale çevir
    const normalUrl = decodeURIComponent(imageUrl);

    // url den dosya yolunu çıkart

    const startIndex = normalUrl.indexOf("/o/") + 3;
    const endIndex = normalUrl.indexOf("?");
    const imagePath = normalUrl.substring(startIndex, endIndex);

    // silinecek dosyanın referansını al
    const fileRef = ref(storage, imagePath);

    // dosyayı sil

    await deleteObject(fileRef);

    return true;
  } catch (error) {
    return false;
  }
};

export default deleteFromStorage;
