import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase";




export async function getProducts() {
  const snapshot = await getDocs(collection(db, "products"));

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function getProductById(id) {
  const snapshot = await getDoc(doc(db, "products", id));

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

export async function createProduct(product) {
  const docRef = await addDoc(collection(db, "products"), product);

  return docRef.id;
}
export async function updateProduct(id, product) {
  await updateDoc(doc(db, "products", id), product);
}

export async function deleteProduct(id) {
  await deleteDoc(doc(db, "products", id));
}