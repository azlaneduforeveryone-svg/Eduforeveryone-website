// Signs students in, saves results with the site's own code, and checks them against
// firestore.rules. Uses Firebase's local test database, never the live one.
// Run: npm test (needs Java 25 or newer)
import test, { before } from "node:test";
import assert from "node:assert/strict";
import type { User } from "firebase/auth";

if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Run this with: npm test");
process.env.NEXT_PUBLIC_FIREBASE_API_KEY = "test";
process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "demo-efe";

type Mods = {
  fs: typeof import("firebase/firestore");
  au: typeof import("firebase/auth");
  fb: typeof import("../lib/firebase");
  site: typeof import("../lib/firebaseDB");
  exams: typeof import("../lib/examResults");
};
let m: Mods;

before(async () => {
  m = {
    fs: await import("firebase/firestore"),
    au: await import("firebase/auth"),
    fb: await import("../lib/firebase"),
    site: await import("../lib/firebaseDB"),
    exams: await import("../lib/examResults"),
  };
  const [host, port] = process.env.FIRESTORE_EMULATOR_HOST!.split(":");
  m.fs.connectFirestoreEmulator(m.fb.db, host, Number(port));
  m.au.connectAuthEmulator(m.fb.auth, `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}`, { disableWarnings: true });
});

async function googleUser(name: string, email = `${name}@example.com`): Promise<User> {
  const token = JSON.stringify({ sub: name, email, email_verified: true, name });
  const { user } = await m.au.signInWithCredential(m.fb.auth, m.au.GoogleAuthProvider.credential(token));
  return user;
}

const signIn = (u: User) =>
  m.site.createOrUpdateUser({ uid: u.uid, displayName: u.displayName, email: u.email, photoURL: u.photoURL });

const quiz = (u: User, score = 100) =>
  m.site.saveQuizScore({
    uid: u.uid, displayName: u.displayName, email: u.email, photoURL: "", gameName: "Islamic Quiz",
    category: "quran", difficulty: "easy", score, correct: 8, total: 10, streak: 3, emailVerified: u.emailVerified,
  });

const exam = (u: User) => ({
  uid: u.uid, displayName: u.displayName ?? "Student", email: u.email ?? "", course: "accounting",
  level: "olevel", levelLabel: "O Level 7707", paper: "Paper 1", total: 1, score: 1, answered: 1,
  timeLimitSec: 5400, durationSec: 60, timedOut: false, attempt: 1, paperId: "p1",
  sections: { "1": { right: 1, total: 1 } }, questions: [{ id: "q1", t: "1.1", p: 0, c: true }], startedAt: Date.now(),
});

const denied = (p: Promise<unknown>) => assert.rejects(p, (e: { code?: string }) => e.code === "permission-denied");

test("signing in with Google creates a profile", async () => {
  const u = await googleUser("sara");
  await signIn(u);
  const p = await m.site.getUserProfile(u.uid);
  assert.equal(p?.email, "sara@example.com");
  assert.equal(p?.totalGames, 0);
});

test("signing up with an email creates a profile", async () => {
  const { user } = await m.au.createUserWithEmailAndPassword(m.fb.auth, "omar@example.com", "test-only-123");
  await signIn(user);
  assert.ok(await m.site.getUserProfile(user.uid));
  await quiz(user);
  assert.equal((await m.site.getUserProfile(user.uid))?.totalScore, 100, "an unverified student still keeps their score");
});

test("a finished quiz is saved to the profile, history and leaderboards", async () => {
  const u = await googleUser("ali");
  await signIn(u);
  await quiz(u);
  const p = await m.site.getUserProfile(u.uid);
  assert.equal(p?.totalScore, 100);
  assert.equal(p?.totalGames, 1);
  assert.equal((await m.site.getUserSessions(u.uid)).length, 1);
  const mine = (rows: { id: string }[]) => rows.find((r) => r.id === u.uid) as { totalScore?: number } | undefined;
  assert.equal(mine(await m.site.getGlobalLeaderboard())?.totalScore, 100);
  assert.equal(mine(await m.site.getCategoryLeaderboard("quran"))?.totalScore, 100);
  await signIn(u);
  assert.equal((await m.site.getUserProfile(u.uid))?.totalScore, 100, "signing in again must not reset the score");
});

test("practice exam, IELTS and GMAT results are saved", async () => {
  const u = await googleUser("hina");
  await m.exams.saveExamAttempt(exam(u));
  assert.equal((await m.exams.getMyAttempts(u.uid)).length, 1);
  await m.site.saveIeltsResult({ uid: u.uid, displayName: "Hina", skill: "reading", band: 7, source: "practice" });
  assert.equal((await m.site.getIeltsSessions(u.uid)).length, 1);
  await m.site.saveGmatResult({ formId: "f1", sections: [], estimatedTotal: 600 } as never, u.uid);
  assert.equal((await m.site.getGmatSessions(u.uid)).length, 1);
});

test("students cannot see or change each other's data", async () => {
  const { doc, getDoc, setDoc, updateDoc } = m.fs;
  const { db } = m.fb;
  const victim = await googleUser("victim");
  await signIn(victim);
  const attempt = await m.exams.saveExamAttempt(exam(victim));
  await denied(updateDoc(doc(db, "examAttempts", attempt), { score: 0 }));
  const other = await googleUser("other");
  await denied(getDoc(doc(db, "users", victim.uid)));
  await denied(getDoc(doc(db, "examAttempts", attempt)));
  await denied(setDoc(doc(db, "users", victim.uid), { totalScore: 0 }));
  await denied(setDoc(doc(db, "admin_notes", "x"), { title: "hacked" }));
  await denied(m.exams.getAllAttempts());
  await denied(setDoc(doc(db, "leaderboard", other.uid), {
    uid: other.uid, displayName: "Cheat", photoURL: "", totalScore: 999999, bestScore: 999999, totalGames: 1,
    updatedAt: m.fs.serverTimestamp(),
  }));
});

test("the admin can read every exam result", async () => {
  const admin = await googleUser("admin", m.exams.ADMIN_EMAIL);
  assert.ok(m.exams.isAdminUser(admin));
  assert.ok((await m.exams.getAllAttempts()).length >= 2);
});

test("AI questions stop at 10 a day", async () => {
  const { doc, setDoc } = m.fs;
  const u = await googleUser("asker");
  const date = new Date().toISOString().slice(0, 10);
  const ref = doc(m.fb.db, "aiTutorUsage", `${u.uid}_${date}`);
  for (let count = 1; count <= 10; count++) await setDoc(ref, { uid: u.uid, date, count });
  await denied(setDoc(ref, { uid: u.uid, date, count: 11 }));
  await denied(setDoc(ref, { uid: u.uid, date, count: 1 }));
});
