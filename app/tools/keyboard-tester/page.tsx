import type { Metadata } from "next";
import { TOOLS, getRelatedTools } from "@/lib/data";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { KeyboardTesterTool } from "@/components/tools/KeyboardTesterTool";

const tool = TOOLS.find((t) => t.id === "keyboard-tester")!;
const related = getRelatedTools("keyboard-tester");

export const metadata: Metadata = {
  title: "Keyboard Tester — Test Every Key Online Free",
  description:
    "Test your keyboard keys instantly with our free online keyboard tester. Detect stuck, dead, or unresponsive keys visually in real-time.",
};

export default function KeyboardTesterPage() {
  return (
    <ToolPageLayout tool={tool} relatedTools={related}>
      <KeyboardTesterTool />
    </ToolPageLayout>
  );
}
