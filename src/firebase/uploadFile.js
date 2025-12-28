import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "./index";
import { v4 } from "uuid";
const uploadFile = async (file) => {
  // dosya yoksa durdur
  if (!file) return null;

  // dosya formatı resim değilse yüklemeyer izin verme
  if (!file.type.startsWith("image")) {
    throw new Error("Medya tipi desteklenmiyor");
  }

  // dosya boyutu 3 mb üzerindeyse yüklemeye izin verme

  if (file.size > 3000000) {
    throw new Error("Medya boyutu sınırı aşıyor (3 mb)");
  }

  // resmin yükleneceği konumun referansını al
  const imageRef = ref(storage, `post-images/${v4()}${file.name}`);

  // resmi storage a yükle
  await uploadBytes(imageRef, file);

  // yüklenen resmin url sini al

  const url = await getDownloadURL(imageRef);

  return url;
};

export default uploadFile;
