import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { BrowserInfoTool } from "@/components/tools/BrowserInfoTool";
const tool = TOOLS.find((t) => t.id === "browser-info")!;
export const metadata: Metadata = { title: "Browser Information Checker — View Full Browser Details", description: "Check your browser name, version, engine, WebGL support, hardware info, and all supported features in one place." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("browser-info")}><BrowserInfoTool /></ToolPageLayout>;
}
