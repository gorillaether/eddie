// src/lib/firebase-config.ts - Environment-based Firebase Configuration

const firebaseConfigs = {
  development: {
    apiKey: "AIzaSyBIfCZ20terA0XWLf59E9wlYbHzp9MHydM",
    authDomain: "eddie-dev-82d4e.firebaseapp.com",
    projectId: "eddie-dev-82d4e",
    storageBucket: "eddie-dev-82d4e.appspot.com",
    messagingSenderId: "89555952960",
    appId: "1:89555952960:web:6b3751924628d75ddbc6a5",
    measurementId: "G-GNG277N17B"
  },
  
  production: {
    apiKey: "AIzaSyD9EVDqbm0YU3xG8-6sCBus7Y_3CHMjnT8",
    authDomain: "eddie-cf581.firebaseapp.com",
    projectId: "eddie-cf581",
    storageBucket: "eddie-cf581.appspot.com",
    messagingSenderId: "1010153941187",
    appId: "1:1010153941187:web:bd9c31d9e404e254761a76",
    measurementId: "G-YLJ5EWH5S4"
  }
}

// --- THIS IS THE AUTOMATED SWITCH ---
// It checks the environment variable set by Next.js during the build process.
// `npm run dev` sets NODE_ENV to 'development'
// `npm run build` sets NODE_ENV to 'production'
const env = process.env.NODE_ENV === 'production' ? 'production' : 'development';

export const ENVIRONMENT = env;

export const firebaseConfig = firebaseConfigs[ENVIRONMENT];