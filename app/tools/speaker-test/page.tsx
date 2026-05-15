import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { SpeakerTestTool } from "@/components/tools/SpeakerTestTool";

const tool = TOOLS.find((t) => t.id === "speaker-test")!;
export const metadata: Metadata = {
  title: "Speaker Test — Test Audio Output Online Free",
  description: "Test your speakers and headphones with channel tests, bass, treble, and frequency sweeps. Works on any device.",
};
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("speaker-test")}><SpeakerTestTool /></ToolPageLayout>;
}
