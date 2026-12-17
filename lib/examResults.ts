// Saving and reading exam-practice results in Firestore (collection `examAttempts`).
// Students can read only their own results. The admin account can read everyone's.
// The rules in firestore.rules enforce this; the checks here only decide what to show.
import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where,
  type Timestamp,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { db } from "@/lib/firebase";

/** The admin account that can see every student's results (must match firestore.rules). */
export const ADMIN_EMAIL = "azlaneduforeveryone@gmail.com";

export function isAdminUser(user: User | null): boolean {
  return Boolean(user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL);
}

export interface ExamAttemptQuestion {
  /** Question id in the bank. */
  id: string;
  /** Topic number. */
  t: string;
  /** Option the student chose, as its position in the bank (0 to 3), or -1 if not answered. */
  p: number;
  /** Whether it was right. */
  c: boolean;
}

export interface ExamAttemptInput {
  uid: string;
  displayName: string;
  email: string;
  course: string;
  level: string;
  levelLabel: string;
  paper: string;
  total: number;
  score: number;
  answered: number;
  timeLimitSec: number;
  durationSec: number;
  timedOut: boolean;
  /** 1 for a new paper, 2 or more when the same paper is tried again. */
  attempt: number;
  /** Same for every attempt at the same set of questions. */
  paperId: string;
  /** Right and total per syllabus section, keyed by section number. */
  sections: Record<string, { right: number; total: number }>;
  questions: ExamAttemptQuestion[];
  startedAt: number;
}

export interface ExamAttempt extends ExamAttemptInput {
  docId: string;
  finishedAt: Timestamp | null;
}

export async function saveExamAttempt(a: ExamAttemptInput): Promise<string> {
  const ref = await addDoc(collection(db, "examAttempts"), { ...a, finishedAt: serverTimestamp() });
  return ref.id;
}

function toAttempt(d: { id: string; data: () => unknown }): ExamAttempt {
  return { ...(d.data() as ExamAttemptInput & { finishedAt: Timestamp | null }), docId: d.id };
}

export function attemptTime(a: ExamAttempt): number {
  return a.finishedAt ? a.finishedAt.toMillis() : a.startedAt;
}

/** The signed-in student's own results, newest first (optionally for one course). */
export async function getMyAttempts(uid: string, course?: string): Promise<ExamAttempt[]> {
  // Filter by uid only (no orderBy), so no composite index is needed; sort here.
  const snap = await getDocs(query(collection(db, "examAttempts"), where("uid", "==", uid), limit(500)));
  return snap.docs
    .map(toAttempt)
    .filter((a) => !course || a.course === course)
    .sort((x, y) => attemptTime(y) - attemptTime(x));
}

/** Admin only: every result, newest first. */
export async function getAllAttempts(max = 5000): Promise<ExamAttempt[]> {
  const snap = await getDocs(query(collection(db, "examAttempts"), orderBy("finishedAt", "desc"), limit(max)));
  return snap.docs.map(toAttempt);
}

export interface RegisteredUser {
  uid: string;
  displayName: string;
  email: string;
  createdAt: Timestamp | null;
  lastSeen: Timestamp | null;
}

/** Admin only: every registered account (users collection). */
export async function getAllUsers(max = 10000): Promise<RegisteredUser[]> {
  const snap = await getDocs(query(collection(db, "users"), limit(max)));
  return snap.docs.map((d) => {
    const x = d.data() as Partial<RegisteredUser>;
    return {
      uid: d.id,
      displayName: x.displayName ?? "",
      email: x.email ?? "",
      createdAt: (x.createdAt as Timestamp) ?? null,
      lastSeen: (x.lastSeen as Timestamp) ?? null,
    };
  });
}
