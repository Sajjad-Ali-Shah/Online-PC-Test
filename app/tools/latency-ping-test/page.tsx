import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { LatencyPingTestTool } from "@/components/tools/LatencyPingTestTool";
const tool = TOOLS.find((t) => t.id === "latency-ping-test")!;
export const metadata: Metadata = { title: "Latency & Ping Test — Test Network Latency and Reaction Time", description: "Measure your network ping to multiple servers and test your reaction time. Find out your connection quality and latency." };
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("latency-ping-test")}><LatencyPingTestTool /></ToolPageLayout>;
}
