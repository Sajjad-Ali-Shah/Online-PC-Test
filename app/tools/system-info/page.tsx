import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { SystemInfoTool } from "@/components/tools/SystemInfoTool";
const tool = TOOLS.find((t) => t.id === "system-info")!;
export const metadata: Metadata = { title: "System Information Checker — View OS, CPU & Hardware Details", description: "View detailed system information including operating system, CPU cores, memory, GPU, and display specs from your browser." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("system-info")}><SystemInfoTool /></ToolPageLayout>;
}
