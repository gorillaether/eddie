import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';
import { firebaseConfig } from './firebase-config';

// Initialize Firebase safely for Next.js
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize and export Firebase services
export const db = getFirestore(app);
export const functions = getFunctions(app, 'us-central1'); // Set your functions region
export const auth = getAuth(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// --- THIS IS THE MISSING PIECE ---
// Export the type definition for our model weights so other components can use it
export interface ModelWeights {
  speed: number;
  pace: number;
  class: number;
  form: number;
  trainer: number;
  trip: number;
}

// --- Callable Function Wrapper ---
// Create a typed reference to the 'chatWithEddie' cloud function for client-side use
const chatWithEddieCallable = httpsCallable<{ message: string; modelWeights: ModelWeights }, { success: boolean; response: string; reason?: string }>(functions, 'chatWithEddie');

/**
 * A client-side function to securely call the 'chatWithEddie' cloud function.
 * @param message The user's question for Eddie.
 * @param modelWeights The current analytical model weights from the UI.
 * @returns The response from Eddie.
 */
export const askEddie = async (message: string, modelWeights: ModelWeights): Promise<string> => {
  try {
    const result = await chatWithEddieCallable({ message, modelWeights });
    if (result.data.success) {
      return result.data.response;
    } else {
      return result.data.response || "An unexpected issue occurred on the backend.";
    }
  } catch (error) {
    console.error("Firebase Functions call failed:", error);
    return "I'm having trouble connecting to my core brain right now. Please try again in a moment.";
  }
};

export default app;