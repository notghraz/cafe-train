// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// --- تنظیمات پروژه Firebase ---
const firebaseConfig = {
  apiKey: "AIzaSyB3ayjrLuHt1URKwyz28TwE-FDsbTo0YB4",
  authDomain: "training-cafe.firebaseapp.com",
  projectId: "training-cafe",
  storageBucket: "training-cafe.firebasestorage.app",
  messagingSenderId: "538698393421",
  appId: "1:538698393421:web:2b0b308c1d26297275b904",
  measurementId: "G-EG176NBSFF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- COLLECTIONS ---
const productsCol = collection(db, "products");
const categoriesCol = collection(db, "categories");

// ===================
// --- توابع محصولات ---
// ===================

// گرفتن تمام محصولات
export async function getAllProducts() {
  const snapshot = await getDocs(productsCol);
  let products = [];
  snapshot.forEach((docItem) => {
    products.push({ id: docItem.id, ...docItem.data() });
  });
  return products;
}

// افزودن محصول جدید
export async function addProduct(productData) {
  // productData = {name, price, description, category, imageUrl}
  try {
    const docRef = await addDoc(productsCol, productData);
    return docRef.id;
  } catch (err) {
    console.error("Error adding product:", err);
    return null;
  }
}

// ویرایش محصول
export async function updateProduct(productId, newData) {
  const productDoc = doc(db, "products", productId);
  try {
    await updateDoc(productDoc, newData);
    return true;
  } catch (err) {
    console.error("Error updating product:", err);
    return false;
  }
}

// حذف محصول
export async function deleteProduct(productId) {
  const productDoc = doc(db, "products", productId);
  try {
    await deleteDoc(productDoc);
    return true;
  } catch (err) {
    console.error("Error deleting product:", err);
    return false;
  }
}

// =======================
// --- توابع دسته‌بندی‌ها ---
// =======================

// گرفتن تمام دسته‌بندی‌ها
export async function getAllCategories() {
  const snapshot = await getDocs(categoriesCol);
  let categories = [];
  snapshot.forEach((docItem) => {
    categories.push({ id: docItem.id, ...docItem.data() });
  });
  return categories;
}

// افزودن دسته‌بندی جدید
export async function addCategory(categoryName) {
  try {
    const docRef = await addDoc(categoriesCol, { name: categoryName });
    return docRef.id;
  } catch (err) {
    console.error("Error adding category:", err);
    return null;
  }
}

// ویرایش دسته‌بندی
export async function updateCategory(categoryId, newName) {
  const categoryDoc = doc(db, "categories", categoryId);
  try {
    await updateDoc(categoryDoc, { name: newName });
    return true;
  } catch (err) {
    console.error("Error updating category:", err);
    return false;
  }
}

// حذف دسته‌بندی
export async function deleteCategory(categoryId) {
  const categoryDoc = doc(db, "categories", categoryId);
  try {
    await deleteDoc(categoryDoc);
    return true;
  } catch (err) {
    console.error("Error deleting category:", err);
    return false;
  }
}
