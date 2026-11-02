import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Unsubscribe,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./config";

export interface GalleryPhotoItem {
  id?: string;
  src: string;
  alt: string;
  createdAt?: number;
  order?: number;
}

type GalleryDoc = {
  imageUrl?: string;
  src?: string;
  alt?: string;
  createdAt?: number;
  order?: number;
};

const GALLERY_COLLECTION = "gallery";

function normalizePhoto(id: string, data: GalleryDoc): GalleryPhotoItem {
  return {
    id,
    src: data.imageUrl || data.src || "",
    alt: data.alt || "",
    createdAt: data.createdAt,
    order: data.order,
  };
}

export const subscribeToGallery = (
  callback: (photos: GalleryPhotoItem[]) => void
): Unsubscribe => {
  const q = query(collection(db, GALLERY_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: GalleryPhotoItem[] = snapshot.docs.map((d) =>
        normalizePhoto(d.id, d.data() as GalleryDoc)
      );
      callback(items);
    },
    (error) => {
      console.warn("Firestore gallery subscription notice:", error.message);
      callback([]);
    }
  );
};

export const addGalleryPhoto = async (photoData: {
  src: string;
  alt: string;
}): Promise<string> => {
  const docRef = await addDoc(collection(db, GALLERY_COLLECTION), {
    imageUrl: photoData.src,
    alt: photoData.alt,
    createdAt: Date.now(),
  });
  return docRef.id;
};

export const deleteGalleryPhoto = async (id: string): Promise<void> => {
  const photoRef = doc(db, GALLERY_COLLECTION, id);
  await deleteDoc(photoRef);
};

export const uploadGalleryImage = async (file: File): Promise<string> => {
  const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "")}`;
  const storageRef = ref(storage, `gallery/${filename}`);
  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type || "image/jpeg",
  });
  return getDownloadURL(snapshot.ref);
};
