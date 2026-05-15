import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { BatteryStatusTool } from "@/components/tools/BatteryStatusTool";
const tool = TOOLS.find((t) => t.id === "battery-status")!;
export const metadata: Metadata = { title: "Battery Status Checker — Check Battery Level & Charge Time", description: "Check your laptop or mobile battery level, charging status, and estimated time remaining using the Browser Battery API." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("battery-status")}><BatteryStatusTool /></ToolPageLayout>;
}
