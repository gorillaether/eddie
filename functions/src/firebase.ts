import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Initialize the app ONCE, here.
initializeApp();

// Create and export the db instance for the rest of our app to use.
export const db = getFirestore();