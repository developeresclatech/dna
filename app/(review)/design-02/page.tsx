import type { Metadata } from "next";
import { Design02PageView } from "@/components/design-02/Design02Page";

export const metadata: Metadata = {
  title: "Design 02 — DNA Originals",
};

export default function Design02Page() {
  return <Design02PageView />;
}
