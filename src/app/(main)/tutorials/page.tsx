import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, ShieldCheck } from "lucide-react";

export default function TutorialsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="text-2xl font-semibold md:text-3xl">Interactive Tutorials</h1>
      </div>
      <p className="text-muted-foreground">
        Learn how to get the most out of Petedraz with these step-by-step guides.
      </p>

      <Card>
        <CardContent className="pt-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-medium">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>Getting Started: Generating Your First Outline</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 text-muted-foreground pl-10">
                <p>1. Navigate to the "Documents" page and click "New Document".</p>
                <p>2. In the "Outline" tab, enter a clear and concise topic for your standards book (e.g., "Web Accessibility Guidelines").</p>
                <p>3. Click the "Generate Outline" button and watch as the AI creates a structured, detailed outline for you.</p>
                <p>4. You can edit the generated outline in the textarea to better fit your specific needs before proceeding.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-medium">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span>Drafting Content with AI and Research</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 text-muted-foreground pl-10">
                <p>1. Once you have an outline, switch to the "Draft" tab.</p>
                <p>2. Use the "Research Tool" to upload any relevant documents (like PDFs, case studies, or internal memos) that should inform the content.</p>
                <p>3. Click the "Draft with AI" button. The AI will read your outline and research to write the first draft of your document.</p>
                <p>4. Review and edit the generated content directly in the editor. You can re-run the drafting process anytime with an updated outline.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-medium">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span>Running AI-Powered Compliance Checks</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 text-muted-foreground pl-10">
                <p>1. Go to the "Compliance" tab once you have a draft ready.</p>
                <p>2. In the "Standards & Regulations" text area, paste the specific rules, laws, or guidelines you need your content to adhere to.</p>
                <p>3. Click "Run Compliance Check". The AI will analyze your content against the provided standards.</p>
                <p>4. Review the compliance score and the AI-generated suggestions for improvement to ensure your document is fully compliant.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
