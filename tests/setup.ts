// Imported first, so lib/firebase.ts starts with test settings and never the live project.
if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Run this with: npm test");
process.env.NEXT_PUBLIC_FIREBASE_API_KEY = "test";
process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "demo-efe";
