import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { InternetSpeedTestTool } from "@/components/tools/InternetSpeedTestTool";

const tool = TOOLS.find((t) => t.id === "internet-speed-test")!;
export const metadata: Metadata = {
  title: "Internet Speed Test — Check Download & Upload Speed",
  description: "Measure your internet download speed, upload speed, and ping latency with a real-time speed test directly in your browser.",
};
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("internet-speed-test")}><InternetSpeedTestTool /></ToolPageLayout>;
}
