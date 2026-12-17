import type { Metadata } from "next";
import MyResultsClient from "./MyResultsClient";

export const metadata: Metadata = {
  title: "My exam results | EduForEveryone",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MyResultsClient />;
}
