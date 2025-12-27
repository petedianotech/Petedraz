'use client';
import { useState } from 'react';
import Link from 'next/link';
import { X, Sparkles, Rocket, Book, Search, SlidersHorizontal, Wand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const genres = [
  { name: 'Sci-Fi', icon: Rocket },
  { name: 'Fantasy', icon: Book },
  { name: 'Mystery', icon: Search },
  { name: 'Thriller', icon: Book },
  { name: 'Romance', icon: Book },
];

export function CreateStory() {
  const [prompt, setPrompt] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Sci-Fi');
  const router = useRouter();

  const handleGenerate = () => {
    router.push('/documents/new/parameters');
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
            <h2 className="text-2xl font-bold">The Spark</h2>
            <Button variant="outline" size="sm" className="bg-primary/10 border-primary/30 text-primary hover:bg-primary/20 hover:text-primary">
              <Sparkles className="mr-2 h-4 w-4" />
              Inspire Me
            </Button>
          </div>
          <div className="relative">
            <Textarea
              placeholder="Once upon a time in a cyberpunk Tokyo, a detective with a memory implant discovered..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              maxLength={500}
              className="bg-card border-border rounded-lg p-4 h-32 resize-none"
            />
            <p className="text-xs text-muted-foreground text-right mt-2">{prompt.length}/500 characters</p>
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
            <h2 className="text-2xl font-bold">Tone & Style</h2>
            <Button variant="link" className="text-muted-foreground">Reset</Button>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span>Simple</span>
                <span>Complexity</span>
                <span>Intricate</span>
              </div>
              <Slider defaultValue={[40]} max={100} step={1} />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span>Lighthearted</span>
                <span>Mood</span>
                <span>Dark</span>
              </div>
              <Slider defaultValue={[60]} max={100} step={1} />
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
                        <p className="text-muted-foreground">Advanced settings coming soon!</p>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </section>

      </main>

      <footer className="p-4 border-t border-border">
        <Button onClick={handleGenerate} size="lg" className="w-full h-14 text-lg bg-primary hover:bg-primary/90">
          <Wand className="mr-2 h-5 w-5" />
          Generate Magic
        </Button>
      </footer>
    </div>
  );
}
