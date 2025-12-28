'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Wand, Sparkles, BookOpen, FileUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { draftContentFromOutlineAndResearch } from '@/ai/flows/draft-content-from-outline-and-research';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';


const OutlinePage = () => {
  const [topic, setTopic] = useState('');
  const [outline, setOutline] = useState('');
  const [chapters, setChapters] = useState<string[]>([]);
  const [isDrafting, setIsDrafting] = useState<number | null>(null);
  const [draftedContent, setDraftedContent] = useState<string[]>([]);
  const [researchFiles, setResearchFiles] = useState<string[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const storedTopic = localStorage.getItem('bookTopic');
    const storedOutline = localStorage.getItem('bookOutline');
    if (storedTopic) setTopic(storedTopic);
    if (storedOutline) {
      setOutline(storedOutline);
      // Crude parsing of chapters. This should be improved if the outline format is complex.
      const chapterSections = storedOutline.split(/\n\s*\n/);
      setChapters(chapterSections);
      setDraftedContent(new Array(chapterSections.length).fill(''));
    }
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

  const handleDraftChapter = async (chapterOutline: string, index: number) => {
    setIsDrafting(index);
    try {
      const result = await draftContentFromOutlineAndResearch({
        outline: chapterOutline,
        researchDocuments: researchFiles,
      });
      
      const newDraftedContent = [...draftedContent];
      newDraftedContent[index] = result.draftedContent;
      setDraftedContent(newDraftedContent);

    } catch (error) {
      console.error("Failed to draft content:", error);
      toast({
        variant: "destructive",
        title: "Error Drafting Content",
        description: "There was a problem drafting the content for this chapter. Please try again.",
      });
    } finally {
      setIsDrafting(null);
    }
  };

  const handleFinalize = () => {
    const fullBookContent = draftedContent.join('\n\n<hr/>\n\n');
    localStorage.setItem('bookDraft', fullBookContent);
    // In a real app, you'd save this to a DB and get an ID
    // For now, we'll use a special 'draft' ID to view the content
    router.push('/documents/draft'); 
  };
  
  const allChaptersDrafted = draftedContent.every(content => content.length > 0) && chapters.length > 0;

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
            <p className="text-muted-foreground">Generate Content</p>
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
          <Accordion type="multiple" className="w-full space-y-3">
             {chapters.length > 0 ? (
              chapters.map((chapter, index) => (
                <AccordionItem value={`item-${index}`} key={index} className="bg-background rounded-lg border-border">
                  <AccordionTrigger className="p-4 text-left hover:no-underline">
                    <span className="font-semibold flex-1">{chapter.split('\n')[0] || `Chapter ${index + 1}`}</span>
                  </AccordionTrigger>
                  <AccordionContent className="p-4 pt-0">
                    <p className="text-muted-foreground whitespace-pre-wrap mb-4">{chapter}</p>
                    {draftedContent[index] ? (
                       <div className="prose prose-invert max-w-none text-sm p-4 bg-primary/10 rounded-md whitespace-pre-wrap">{draftedContent[index]}</div>
                    ) : (
                      <Button onClick={() => handleDraftChapter(chapter, index)} disabled={isDrafting !== null}>
                        {isDrafting === index ? (
                          <>
                            <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Wand className="mr-2 h-4 w-4" />
                            Generate Chapter
                          </>
                        )}
                      </Button>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))
            ) : (
              <p>Loading outline...</p>
            )}
          </Accordion>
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
      
      {allChaptersDrafted && (
         <footer className="p-4 border-t border-border">
            <Button onClick={handleFinalize} size="lg" className="w-full h-14 text-lg">
                Finalize & Export
                <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
         </footer>
      )}
    </div>
  );
};

export default OutlinePage;
