import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { FpsTestTool } from "@/components/tools/FpsTestTool";

const tool = TOOLS.find((t) => t.id === "fps-test")!;
export const metadata: Metadata = {
  title: "FPS Test — Measure Browser Frame Rate Online",
  description: "Measure your browser rendering FPS in real-time. Check if your display and GPU can handle smooth animations.",
};
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("fps-test")}><FpsTestTool /></ToolPageLayout>;
}
