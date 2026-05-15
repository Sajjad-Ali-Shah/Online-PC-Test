import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { MicrophoneTesterTool } from "@/components/tools/MicrophoneTesterTool";

const tool = TOOLS.find((t) => t.id === "microphone-tester")!;
export const metadata: Metadata = {
  title: "Microphone Tester — Test Your Mic Online Free",
  description: "Check if your microphone works with real-time audio visualization. Test mic sensitivity and recording quality in your browser.",
};
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("microphone-tester")}><MicrophoneTesterTool /></ToolPageLayout>;
}
