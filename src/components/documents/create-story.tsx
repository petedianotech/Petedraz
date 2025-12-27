'use client';
import { useState } from 'react';
import Link from 'next/link';
import { X, Sparkles, Rocket, Book, Search, SlidersHorizontal, Wand, FileText, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { generateOutlineFromTopic } from '@/ai/flows/generate-outline-from-topic';
import { generateTitleFromTopic } from '@/ai/flows/generate-title-from-topic';
import { useToast } from '@/hooks/use-toast';

const genres = [
  { name: 'Sci-Fi', icon: Rocket },
  { name: 'Fantasy', icon: Book },
  { name: 'Mystery', icon: Search },
  { name: 'Thriller', icon: Book },
  { name: 'Romance', icon: Book },
];

export function CreateStory() {
  const [topic, setTopic] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Sci-Fi');
  const [pageCount, setPageCount] = useState([25]);
  const [chapterCount, setChapterCount] = useState([10]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingTitle, setIsGeneratingTitle] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleGenerateOutline = async () => {
    setIsGenerating(true);
    try {
      const result = await generateOutlineFromTopic({ 
        topic,
        pageCount: pageCount[0],
        chapterCount: chapterCount[0]
      });
      
      // Store the outline and topic in localStorage to pass to the next page
      localStorage.setItem('bookTopic', topic);
      localStorage.setItem('bookOutline', result.outline);
      
      router.push('/documents/new/outline');
    } catch (error) {
      console.error("Failed to generate outline:", error);
      toast({
        variant: "destructive",
        title: "Error Generating Outline",
        description: "There was a problem creating the book outline. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleGenerateTitle = async () => {
    setIsGeneratingTitle(true);
    try {
      const result = await generateTitleFromTopic({ topic, genre: selectedGenre });
      if (result.title) {
        setTopic(result.title);
      }
    } catch (error) {
      console.error("Failed to generate title:", error);
       toast({
        variant: "destructive",
        title: "Error Generating Title",
        description: "Could not generate a title. Please try again.",
      });
    } finally {
      setIsGeneratingTitle(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <Link href="/dashboard" passHref>
          <Button variant="ghost" size="icon">
            <X className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Create New Story</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8">
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Book Title</h2>
            <Button variant="outline" size="sm" onClick={handleGenerateTitle} disabled={isGeneratingTitle} className="bg-primary/10 border-primary/30 text-primary hover:bg-primary/20 hover:text-primary">
              {isGeneratingTitle ? (
                <>
                  <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Title
                </>
              )}
            </Button>
          </div>
          <div className="relative">
            <Textarea
              placeholder="e.g., 'The Last Starlight' or a brief idea"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              maxLength={150}
              className="bg-card border-border rounded-lg p-4 h-24 resize-none"
            />
            <p className="text-xs text-muted-foreground text-right mt-2">{topic.length}/150 characters</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Genre</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {genres.map((genre) => (
              <button
                key={genre.name}
                onClick={() => setSelectedGenre(genre.name)}
                className={cn(
                  'flex flex-col items-center justify-center gap-2 p-4 aspect-square rounded-xl border-2 transition-colors',
                  selectedGenre === genre.name
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-card border-border hover:border-primary/50'
                )}
              >
                <genre.icon className="w-8 h-8" />
                <span className="text-sm font-medium">{genre.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Book Size</h2>
          </div>
          <div className="space-y-6 bg-card rounded-xl p-4">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <div className='flex items-center gap-2'>
                    <FileText className='w-4 h-4' />
                    <span>Page Count</span>
                </div>
                <span className='font-bold text-primary'>{pageCount[0]} pages</span>
              </div>
              <Slider 
                value={pageCount} 
                onValueChange={setPageCount}
                min={15}
                max={50} 
                step={1} 
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <div className='flex items-center gap-2'>
                    <BookOpen className='w-4 h-4' />
                    <span>Chapter Count</span>
                </div>
                <span className='font-bold text-primary'>{chapterCount[0]} chapters</span>
              </div>
              <Slider 
                value={chapterCount} 
                onValueChange={setChapterCount}
                min={1}
                max={20} 
                step={1} 
              />
            </div>
          </div>
        </section>

        <section>
            <Accordion type="single" collapsible>
                <AccordionItem value="advanced-settings" className="border-none">
                    <AccordionTrigger className="bg-card hover:bg-card/90 rounded-lg px-4 py-3 text-lg font-semibold data-[state=open]:rounded-b-none">
                        <div className="flex items-center gap-3">
                            <SlidersHorizontal className="h-5 w-5" />
                            Advanced Settings
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="bg-card rounded-b-lg p-4 space-y-4">
                        <p className="text-muted-foreground">Advanced settings for tone and style are coming soon!</p>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </section>

      </main>

      <footer className="p-4 border-t border-border">
        <Button onClick={handleGenerateOutline} size="lg" className="w-full h-14 text-lg bg-primary hover:bg-primary/90" disabled={isGenerating || !topic}>
          {isGenerating ? (
            <>
              <Sparkles className="mr-2 h-5 w-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand className="mr-2 h-5 w-5" />
              Generate Outline
            </>
          )}
        </Button>
      </footer>
    </div>
  );
}
