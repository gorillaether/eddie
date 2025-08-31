// Forcing a fresh deploy on August 7, 2025 at 1:04 PM

export const aiconfig = {
  // --- DEVELOPMENT SWITCH ---
  // SET THIS TO 'true' for FREE development using mock responses.
  // SET THIS TO 'false' to make REAL (but free tier) Gemini API calls.
  useMock: false, // Changed to false for real AI

  // --- GOOGLE CLOUD PROJECT DETAILS ---
  // Make sure this is your DEVELOPMENT project ID
  project: 'eddie-dev-82d4e', // Correct dev project

  location: 'us-central1',

  // --- GEMINI MODEL SETTINGS ---
  model: 'gemini-1.5-flash-001', // Using stable model for reliability
};