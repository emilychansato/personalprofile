import type { Metadata } from "next";
import { DirectoryGrid } from "@/components/sections/DirectoryGrid";

export const metadata: Metadata = {
  title: "Directory",
  description: "Every world in the archive, one raw index.",
};

export default function DirectoryPage() {
  return <DirectoryGrid />;
}
