import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { DeadPixelTestTool } from "@/components/tools/DeadPixelTestTool";
const tool = TOOLS.find((t) => t.id === "dead-pixel-test")!;
export const metadata: Metadata = { title: "Dead Pixel Test — Find Dead or Stuck Pixels on Your Screen", description: "Detect dead, stuck, or hot pixels on your monitor by cycling through solid color screens. Free and works on any display." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("dead-pixel-test")}><DeadPixelTestTool /></ToolPageLayout>;
}
