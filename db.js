// db.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, deleteDoc, where, doc } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBiFJBUGfmbz_d16xrp9uqh0GDVv6iYcQ4",
  authDomain: "csdc-quiz-7d3fa.firebaseapp.com",
  projectId: "csdc-quiz-7d3fa",
  storageBucket: "csdc-quiz-7d3fa.appspot.com",
  messagingSenderId: "840268048322",
  appId: "1:840268048322:web:c490bcc95fa3c484c3585b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Expose helper functions globally
window.saveRegistration = async function (data) {
  try {
    const docRef = await addDoc(collection(db, "registered_people_registered"), {
      ...data,
      createdAt: new Date().toISOString()
    });
    return { isOk: true, id: docRef.id };
  } catch (err) {
    console.error('saveRegistration error', err);
    return { isOk: false, error: err.message || err };
  }
};

window.getRegisteredPeople = async function () {
  try {
    const q = query(collection(db, "registered_people_registered"), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    const results = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return { isOk: true, data: results };
  } catch (err) {
    console.error('getRegisteredPeople error', err);
    return { isOk: false, error: err.message || err };
  }
};

window.deleteAllRegisteredPeople = async function () {
  try {
    const colRef = collection(db, "registered_people_registered");
    const snap = await getDocs(colRef);
    const deletions = snap.docs.map(d => deleteDoc(d.ref));
    await Promise.all(deletions);
    return { isOk: true, deleted: snap.docs.length };
  } catch (err) {
    console.error('deleteAllRegisteredPeople error', err);
    return { isOk: false, error: err.message || err };
  }
};

window.deleteRegisteredPerson = async function (id) {
  try {
    await deleteDoc(doc(db, "registered_people_registered", id));
    return { isOk: true };
  } catch (err) {
    console.error('deleteRegisteredPerson error', err);
    return { isOk: false, error: err.message || err };
  }
};

window.deleteRegisteredByEmail = async function (email) {
  try {
    const q = query(collection(db, "registered_people_registered"), where('email', '==', email));
    const snap = await getDocs(q);
    const deletions = snap.docs.map(d => deleteDoc(d.ref));
    await Promise.all(deletions);
    return { isOk: true, deleted: snap.docs.length };
  } catch (err) {
    console.error('deleteRegisteredByEmail error', err);
    return { isOk: false, error: err.message || err };
  }
};

// Results helpers
window.saveResult = async function (data) {
  try {
    const docRef = await addDoc(collection(db, "quiz_results"), {
      ...data,
      createdAt: new Date().toISOString()
    });
    return { isOk: true, id: docRef.id };
  } catch (err) {
    console.error('saveResult error', err);
    return { isOk: false, error: err.message || err };
  }
};

window.getResults = async function () {
  try {
    const q = query(collection(db, "quiz_results"), orderBy('completed_at', 'desc'));
    const snap = await getDocs(q);
    const results = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return { isOk: true, data: results };
  } catch (err) {
    console.error('getResults error', err);
    return { isOk: false, error: err.message || err };
  }
};
