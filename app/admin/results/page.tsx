import type { Metadata } from "next";
import AdminResultsClient from "./AdminResultsClient";

export const metadata: Metadata = {
  title: "Student results | Admin | EduForEveryone",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminResultsClient />;
}
