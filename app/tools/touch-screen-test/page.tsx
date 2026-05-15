import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { TouchScreenTestTool } from "@/components/tools/TouchScreenTestTool";
const tool = TOOLS.find((t) => t.id === "touch-screen-test")!;
export const metadata: Metadata = { title: "Touch Screen Test — Test Multi-Touch Responsiveness Online", description: "Test your touchscreen responsiveness and multi-touch support. Draw on the canvas to verify all touch zones work." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("touch-screen-test")}><TouchScreenTestTool /></ToolPageLayout>;
}
