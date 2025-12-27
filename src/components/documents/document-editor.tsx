'use client';

import { useState, useRef, useTransition } from 'react';
import {
  FileUp,
  Loader2,
  Sparkles,
  ShieldCheck,
  FileDown,
  BookOpen,
  ClipboardList,
  Eye,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { generateOutlineFromTopic } from '@/ai/flows/generate-outline-from-topic';
import { draftContentFromOutlineAndResearch } from '@/ai/flows/draft-content-from-outline-and-research';
import { checkContentForCompliance } from '@/ai/flows/check-content-for-compliance';

export function DocumentEditor({ documentId }: { documentId: string }) {
  const { toast } = useToast();
  const [isOutlineLoading, startOutlineTransition] = useTransition();
  const [isDraftingLoading, startDraftingTransition] = useTransition();
  const [isComplianceLoading, startComplianceTransition] = useTransition();

  const [topic, setTopic] = useState('');
  const [outline, setOutline] = useState('');
  const [draft, setDraft] = useState('');
  const [researchFiles, setResearchFiles] = useState<string[]>([]);
  const [complianceStandards, setComplianceStandards] = useState('');
  const [complianceResult, setComplianceResult] = useState<{
    score: number;
    suggestions: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerateOutline = () => {
    if (!topic) {
      toast({ title: 'Topic is required', description: 'Please enter a topic to generate an outline.', variant: 'destructive' });
      return;
    }
    startOutlineTransition(async () => {
      const result = await generateOutlineFromTopic({ topic });
      if (result.outline) {
        setOutline(result.outline);
        toast({ title: 'Outline Generated', description: 'The AI has successfully generated an outline.' });
      } else {
        toast({ title: 'Error', description: 'Failed to generate outline.', variant: 'destructive' });
      }
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const filePromises = Array.from(files).map((file) => {
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = (e) => reject(e);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(filePromises)
      .then((base64Files) => {
        setResearchFiles((prev) => [...prev, ...base64Files]);
        toast({ title: 'Files Uploaded', description: `${files.length} research document(s) added.` });
      })
      .catch(() => toast({ title: 'File Read Error', description: 'Could not read the selected files.', variant: 'destructive' }));
  };

  const handleDraftContent = () => {
    if (!outline) {
      toast({ title: 'Outline is required', description: 'Please generate or provide an outline first.', variant: 'destructive' });
      return;
    }
    startDraftingTransition(async () => {
      const result = await draftContentFromOutlineAndResearch({ outline, researchDocuments: researchFiles });
      if (result.draftedContent) {
        setDraft(result.draftedContent);
        toast({ title: 'Content Drafted', description: 'The AI has successfully drafted the content.' });
      } else {
        toast({ title: 'Error', description: 'Failed to draft content.', variant: 'destructive' });
      }
    });
  };

  const handleComplianceCheck = () => {
    if (!draft || !complianceStandards) {
      toast({ title: 'Content and standards are required', description: 'Please provide content and compliance standards.', variant: 'destructive' });
      return;
    }
    startComplianceTransition(async () => {
      const result = await checkContentForCompliance({ content: draft, standards: complianceStandards });
      if (result.complianceScore !== undefined) {
        setComplianceResult({ score: result.complianceScore, suggestions: result.suggestions });
        toast({ title: 'Compliance Check Complete', description: `Your content scored ${result.complianceScore}/100.` });
      } else {
        toast({ title: 'Error', description: 'Failed to run compliance check.', variant: 'destructive' });
      }
    });
  };

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="icon">
          <Link href="/dashboard">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          {documentId === "new" ? "New Book" : "Editing Book"}
        </h1>
        <div className="items-center gap-2 ml-auto flex">
          <Button variant="outline" size="sm">
            Save Draft
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="secondary">
                Export <FileDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>PDF</DropdownMenuItem>
              <DropdownMenuItem>EPUB</DropdownMenuItem>
              <DropdownMenuItem>DOCX</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Tabs defaultValue="outline" className="flex-grow">
        <TabsList className="grid w-full grid-cols-4 bg-card">
          <TabsTrigger value="outline"><BookOpen className="w-4 h-4 mr-2" />Outline</TabsTrigger>
          <TabsTrigger value="draft"><ClipboardList className="w-4 h-4 mr-2" />Draft</TabsTrigger>
          <TabsTrigger value="review"><Eye className="w-4 h-4 mr-2" />Review</TabsTrigger>
          <TabsTrigger value="compliance"><ShieldCheck className="w-4 h-4 mr-2" />Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="outline" className="mt-6">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Generate Outline</CardTitle>
              <CardDescription>Start by providing a topic for your book, and let our AI generate a comprehensive outline.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="topic">Topic</Label>
                <Input id="topic" placeholder="e.g., 'A sci-fi epic on a distant planet'" value={topic} onChange={(e) => setTopic(e.target.value)} />
              </div>
              <Button onClick={handleGenerateOutline} disabled={isOutlineLoading}>
                {isOutlineLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Outline
              </Button>
              <div className="space-y-2">
                <Label htmlFor="outline">Generated Outline</Label>
                <Textarea id="outline" placeholder="Your AI-generated outline will appear here..." value={outline} onChange={(e) => setOutline(e.target.value)} rows={15} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="draft" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Draft Content</CardTitle>
                  <CardDescription>Use the generated outline and optional research documents to draft the content.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={handleDraftContent} disabled={isDraftingLoading}>
                    {isDraftingLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Draft with AI
                  </Button>
                  <Textarea placeholder="Your drafted content will appear here..." value={draft} onChange={(e) => setDraft(e.target.value)} rows={25} className="mt-4" />
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Research Tool</CardTitle>
                  <CardDescription>Upload research documents (PDF, TXT, DOCX) to provide context for the AI.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" multiple accept=".pdf,.txt,.docx" />
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <FileUp className="mr-2 h-4 w-4" /> Upload Files
                  </Button>
                  {researchFiles.length > 0 && (
                    <div className="mt-4 text-sm text-muted-foreground">
                      {researchFiles.length} file(s) uploaded.
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Outline</CardTitle>
                  <CardDescription>Your generated outline for reference.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea value={outline} readOnly rows={10} className="bg-muted" />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="review" className="mt-6">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Review & Collaborate</CardTitle>
              <CardDescription>Share your document and gather feedback. (Feature coming soon)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea value={draft} readOnly rows={20} className="bg-muted" />
              <Label>Comments</Label>
              <Textarea placeholder="Add a comment..." />
              <Button>Submit Comment</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="compliance" className="mt-6">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>AI Compliance Check</CardTitle>
              <CardDescription>Check your drafted content against relevant standards and regulations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="standards">Standards & Regulations</Label>
                <Textarea id="standards" placeholder="Paste the standards you want to check against (e.g., style guides, publisher requirements)..." value={complianceStandards} onChange={(e) => setComplianceStandards(e.target.value)} rows={8} />
              </div>
              <Button onClick={handleComplianceCheck} disabled={isComplianceLoading}>
                {isComplianceLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                Run Compliance Check
              </Button>
              {complianceResult && (
                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle>Compliance Report</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Compliance Score: {complianceResult.score}/100</Label>
                      <Progress value={complianceResult.score} className="w-full mt-2" />
                    </div>
                    <div>
                      <Label>AI Suggestions for Improvement</Label>
                      <Textarea value={complianceResult.suggestions} readOnly rows={10} className="bg-background mt-2" />
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
