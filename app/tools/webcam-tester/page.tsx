import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { WebcamTesterTool } from "@/components/tools/WebcamTesterTool";

const tool = TOOLS.find((t) => t.id === "webcam-tester")!;
export const metadata: Metadata = {
  title: "Webcam Tester — Test Your Camera Online Free",
  description: "Test your webcam with a live video preview. Check resolution, frame rate, and image quality directly in your browser.",
};
export default function Page() {
  return <ToolPageLayout tool={tool} relatedTools={getRelatedTools("webcam-tester")}><WebcamTesterTool /></ToolPageLayout>;
}
