import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { MonitorRefreshRateTool } from "@/components/tools/MonitorRefreshRateTool";
const tool = TOOLS.find((t) => t.id === "monitor-refresh-rate")!;
export const metadata: Metadata = { title: "Monitor Refresh Rate Test — Check Your Display Hz Online", description: "Detect your monitor's actual refresh rate in Hz. See if your display is running at 60Hz, 120Hz, 144Hz, or higher." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("monitor-refresh-rate")}><MonitorRefreshRateTool /></ToolPageLayout>;
}
