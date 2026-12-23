import type { Metadata } from "next";
import { Design01PageView } from "@/components/design-01/Design01Page";

export const metadata: Metadata = {
  title: "Design 01 — DNA Originals",
};

export default function Design01Page() {
  return <Design01PageView />;
}
