import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Projekte" };

export default function ProjectsRedirectPage() {
  redirect("/phases/zertifikate");
}
