import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Unsubscribe,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./config";

export interface ClubEvent {
  id?: string;
  title: string;
  date: string;
  dateTimestamp: number;
  month: number;
  day: number;
  year: number;
  image: string;
  category: string;
  description: string;
  createdAt?: number;
}

type EventDoc = {
  title?: string;
  date?: string;
  dateTimestamp?: number;
  month?: number;
  day?: number;
  year?: number;
  imageUrl?: string;
  image?: string;
  category?: string;
  description?: string;
  createdAt?: number;
};

const EVENTS_COLLECTION = "events";

function normalizeEvent(id: string, data: EventDoc): ClubEvent {
  const image = data.imageUrl || data.image || "";
  let dateTimestamp = data.dateTimestamp ?? 0;

  if (!dateTimestamp && typeof data.year === "number" && typeof data.month === "number" && typeof data.day === "number") {
    dateTimestamp = new Date(data.year, data.month, data.day).getTime();
  }

  const parsed = dateTimestamp ? new Date(dateTimestamp) : null;

  return {
    id,
    title: data.title || "",
    date: data.date || "",
    dateTimestamp,
    month: typeof data.month === "number" ? data.month : parsed ? parsed.getMonth() : 0,
    day: typeof data.day === "number" ? data.day : parsed ? parsed.getDate() : 1,
    year: typeof data.year === "number" ? data.year : parsed ? parsed.getFullYear() : new Date().getFullYear(),
    image,
    category: data.category || "",
    description: data.description || "",
    createdAt: data.createdAt,
  };
}

export const subscribeToEvents = (callback: (events: ClubEvent[]) => void): Unsubscribe => {
  const q = query(collection(db, EVENTS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ClubEvent[] = snapshot.docs.map((d) =>
        normalizeEvent(d.id, d.data() as EventDoc)
      );
      callback(items);
    },
    (error) => {
      console.warn("Firestore events subscription notice:", error.message);
      callback([]);
    }
  );
};

export const addEvent = async (
  eventData: Omit<ClubEvent, "id" | "createdAt">
): Promise<string> => {
  const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
    title: eventData.title,
    date: eventData.date,
    dateTimestamp: eventData.dateTimestamp,
    month: eventData.month,
    day: eventData.day,
    year: eventData.year,
    imageUrl: eventData.image,
    category: eventData.category,
    description: eventData.description,
    createdAt: Date.now(),
  });
  return docRef.id;
};

export const updateEvent = async (
  id: string,
  eventData: Partial<Omit<ClubEvent, "id">>
): Promise<void> => {
  const payload: Record<string, unknown> = { ...eventData };
  if (eventData.image !== undefined) {
    payload.imageUrl = eventData.image;
    delete payload.image;
  }
  const eventRef = doc(db, EVENTS_COLLECTION, id);
  await updateDoc(eventRef, payload);
};

export const deleteEvent = async (id: string): Promise<void> => {
  const eventRef = doc(db, EVENTS_COLLECTION, id);
  await deleteDoc(eventRef);
};

export const uploadEventImage = async (file: File): Promise<string> => {
  const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "")}`;
  const storageRef = ref(storage, `events/${filename}`);
  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type || "image/jpeg",
  });
  return getDownloadURL(snapshot.ref);
};
