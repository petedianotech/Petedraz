'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Wand, Sparkles, BookOpen, FileUp } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { draftContentFromOutlineAndResearch } from '@/ai/flows/draft-content-from-outline-and-research';
import { useToast } from '@/hooks/use-toast';

const OutlinePage = () => {
  const [topic, setTopic] = useState('');
  const [outline, setOutline] = useState('');
  const [isDrafting, setIsDrafting] = useState(false);
  const [researchFiles, setResearchFiles] = useState<string[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const storedTopic = localStorage.getItem('bookTopic');
    const storedOutline = localStorage.getItem('bookOutline');
    if (storedTopic) setTopic(storedTopic);
    if (storedOutline) setOutline(storedOutline);
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const files = Array.from(event.target.files);
      const filePromises = files.map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.onerror = (e) => reject(e);
          reader.readAsDataURL(file);
        });
      });

      Promise.all(filePromises).then(setResearchFiles).catch(console.error);
    }
  };

  const handleDraftContent = async () => {
    setIsDrafting(true);
    try {
      const result = await draftContentFromOutlineAndResearch({
        outline,
        researchDocuments: researchFiles,
      });

      localStorage.setItem('bookDraft', result.draftedContent);
      router.push('/documents/draft'); // Navigate to a page to view the draft

    } catch (error) {
      console.error("Failed to draft content:", error);
      toast({
        variant: "destructive",
        title: "Error Drafting Content",
        description: "There was a problem drafting the content. Please try again.",
      });
    } finally {
      setIsDrafting(false);
    }
  };


  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <Link href="/documents/new" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold text-center truncate px-2">{topic || 'Book Outline'}</h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm mb-2">
            <p className="text-primary font-semibold">STEP 2 OF 3</p>
            <p className="text-muted-foreground">Review Outline</p>
          </div>
          <Progress value={66} className="h-2" />
        </div>

        <Card className="bg-card p-6 rounded-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-primary/20 p-3 rounded-full">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Generated Outline</h2>
          </div>
          <div className="prose prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">
            {outline ? (
              <p>{outline}</p>
            ) : (
              <p>Loading outline...</p>
            )}
          </div>
        </Card>
        
        <Card className="bg-card p-6 rounded-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-primary/20 p-3 rounded-full">
              <FileUp className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Add Research (Optional)</h2>
          </div>
          <p className="text-muted-foreground mb-4">Upload documents for the AI to reference when writing.</p>
          <Button asChild variant="outline" className="w-full border-dashed">
            <label htmlFor="file-upload">
              {researchFiles.length > 0 ? `${researchFiles.length} file(s) selected` : 'Upload Files'}
              <input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} multiple />
            </label>
          </Button>
        </Card>
      </main>
      
      <footer className="p-4 border-t border-border">
        <Button onClick={handleDraftContent} size="lg" className="w-full h-14 text-lg" disabled={isDrafting || !outline}>
          {isDrafting ? (
            <>
              <Sparkles className="mr-2 h-5 w-5 animate-spin" />
              Drafting Content...
            </>
          ) : (
            <>
              <Wand className="mr-2 h-5 w-5" />
              Draft Book Content
            </>
          )}
        </Button>
      </footer>
    </div>
  );
};

export default OutlinePage;
