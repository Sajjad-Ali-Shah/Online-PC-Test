import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { MouseTesterTool } from "@/components/tools/MouseTesterTool";

const tool = TOOLS.find((t) => t.id === "mouse-tester")!;
export const metadata: Metadata = { title: "Mouse Tester — Test Mouse Buttons & Scroll Online", description: "Test all mouse buttons, scroll wheel, and pointer movement with our free online mouse tester." };

export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("mouse-tester")}><MouseTesterTool /></ToolPageLayout>;
}
