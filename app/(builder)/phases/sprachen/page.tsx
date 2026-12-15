import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Sprachkenntnisse" };

export default function Step6Page() {
  redirect("/phases/skills");
}
