// lib/adminDB.ts
import {
  collection, getDocs, writeBatch, doc,
  addDoc, serverTimestamp,
  query, orderBy, limit, getCountFromServer,
} from "firebase/firestore";
import { db } from "./firebase";

// ── Public pages: keep admin content in the browser for an hour ───────────────
// Without this, every visit downloads the whole collection again and uses up
// the daily free Firestore reads.
const CACHE_MS = 60 * 60 * 1000;
const cacheKey = (name: string) => `efe_content_${name}`;
const inFlight = new Map<string, Promise<Record<string, unknown>[]>>();

export async function getPublicCollection(collectionName: string): Promise<Record<string, unknown>[]> {
  try {
    const hit = JSON.parse(localStorage.getItem(cacheKey(collectionName)) || "null");
    if (hit && Date.now() - hit.at < CACHE_MS && Array.isArray(hit.items)) return hit.items;
  } catch { /* storage is off or full: load as normal */ }

  let load = inFlight.get(collectionName);
  if (!load) {
    load = getCollectionData(collectionName).then((items) => {
      try {
        localStorage.setItem(cacheKey(collectionName), JSON.stringify({ at: Date.now(), items }));
      } catch { /* too big or storage is off */ }
      return items;
    }).finally(() => inFlight.delete(collectionName));
    inFlight.set(collectionName, load);
  }
  return load;
}

function forgetCached(collectionName: string) {
  try { localStorage.removeItem(cacheKey(collectionName)); } catch { /* ignore */ }
}

export type SaveMode = "replace" | "append";

// ── Remove undefined values — Firebase rejects them ───────────────────────────
function cleanUndefined(obj: Record<string, unknown>): Record<string, unknown> {
  return JSON.parse(JSON.stringify(obj, (_, v) => v === undefined ? null : v));
}

// ── Generic batch write (handles >500 items) ──────────────────────────────────
export async function saveToCollection(
  collectionName: string,
  data: Record<string, unknown>[],
  mode: SaveMode
) {
  if (mode === "replace") {
    await clearCollection(collectionName);
  }

  // Split into chunks of 499
  const chunks: Record<string, unknown>[][] = [];
  for (let i = 0; i < data.length; i += 499) {
    chunks.push(data.slice(i, i + 499));
  }

  for (const chunk of chunks) {
    const batch = writeBatch(db);
    for (const item of chunk) {
      const ref = doc(collection(db, collectionName));
      batch.set(ref, cleanUndefined({ ...item, _uploadedAt: serverTimestamp() }));
    }
    await batch.commit();
  }

  forgetCached(collectionName);

  // Log upload
  await addDoc(collection(db, "admin_uploads"), {
    collection: collectionName,
    count: data.length,
    mode,
    uploadedAt: serverTimestamp(),
  });
}

// ── Clear all documents in a collection ───────────────────────────────────────
export async function clearCollection(collectionName: string) {
  const snap = await getDocs(collection(db, collectionName));
  const chunks: typeof snap.docs[] = [];
  for (let i = 0; i < snap.docs.length; i += 499) {
    chunks.push(snap.docs.slice(i, i + 499));
  }
  for (const chunk of chunks) {
    const batch = writeBatch(db);
    chunk.forEach(d => batch.delete(d.ref));
    await batch.commit();
  }
  forgetCached(collectionName);
}

// ── Get all documents from a collection ──────────────────────────────────────
export async function getCollectionData(collectionName: string): Promise<Record<string, unknown>[]> {
  const snap = await getDocs(collection(db, collectionName));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ── Get document count ────────────────────────────────────────────────────────
export async function getCollectionCount(collectionName: string): Promise<number> {
  const snap = await getCountFromServer(collection(db, collectionName));
  return snap.data().count;
}

// ── Get upload history ────────────────────────────────────────────────────────
export async function getUploadHistory(count = 15) {
  const q = query(
    collection(db, "admin_uploads"),
    orderBy("uploadedAt", "desc"),
    limit(count)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ── Get admin_quiz questions (for IslamicQuizGame) ────────────────────────────
export async function getAdminQuizQuestions() {
  return getPublicCollection("admin_quiz");
}
export async function getAdminIELTSListening() {
  return getPublicCollection("admin_ielts_listening");
}