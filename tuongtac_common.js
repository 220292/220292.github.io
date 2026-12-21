import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
export const db = getDatabase(initializeApp({
  apiKey: "AIzaSyBJM31Bw7fqSIhDFGLNMNP8UxGXLtay5ps",
  authDomain: "tathao-99.firebaseapp.com",
  databaseURL: "https://tathao-99-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tathao-99",
  appId: "1:605536446812:web:0715db2fa089ee0d9ef999"
}));
export const session = ref(db, "live_session");
export const $ = id => document.getElementById(id);
export const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
