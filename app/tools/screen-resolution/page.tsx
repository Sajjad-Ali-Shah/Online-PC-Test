import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ScreenResolutionTool } from "@/components/tools/ScreenResolutionTool";

const tool = TOOLS.find((t) => t.id === "screen-resolution")!;
export const metadata: Metadata = {
  title: "Screen Resolution Checker — Check Your Display Size Online",
  description: "Instantly check your screen resolution, viewport size, device pixel ratio, and color depth. Essential for developers and designers.",
};
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("screen-resolution")}><ScreenResolutionTool /></ToolPageLayout>;
}
