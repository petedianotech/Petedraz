'use client';

import {
  ArrowLeft,
  Book,
  Bot,
  GripVertical,
  List,
  Pilcrow,
  Plus,
  Sparkles,
  Edit,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from '@/components/ui/sheet';
import { Badge } from '../ui/badge';

const chapters = [
  { id: 1, title: 'The Spark' },
  { id: 2, title: 'Shadows in the Code' },
  { id: 3, title: 'The Awakening' },
];

export function DocumentEditor({ documentId }: { documentId: string }) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-background z-10">
        <Link href="/dashboard" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-lg font-semibold truncate">Chapter 3: The Awake...</h1>
          <p className="text-xs text-muted-foreground">
            1,240 words • Last saved just now
          </p>
        </div>
        <Button variant="link" className="text-primary">Done</Button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <h1 className="text-4xl font-bold">The Awakening</h1>
        <div className="prose prose-invert max-w-none text-foreground/90 space-y-4 text-lg">
          <p>
            The neon lights of the city reflected in the puddles, creating a
            kaleidoscope of colors on the wet pavement. Kael pulled his collar
            up against the biting wind, his eyes scanning the crowd. He wasn't
            supposed to be here. None of them were.
          </p>
          <p>
            "Keep moving," a voice buzzed in his ear. It was faint, distorted
            by the interference of the Sector 4 jammers. "They're scanning the
            perimeter."
          </p>
          <p>
            Kael nodded imperceptibly, merging with a group of workers heading
            toward the transit station. The massive holographic advertisements
            overhead flickered, showing smiling faces selling synthetic
            dreams.
          </p>
        </div>

        <div className="my-8">
          <Image
            src="https://picsum.photos/seed/cyberpunk-city/800/400"
            alt="Cyberpunk city street"
            width={800}
            height={400}
            className="rounded-lg object-cover"
            data-ai-hint="cyberpunk city"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
            <Button variant="outline" size="sm" className="bg-primary/10 border-primary/30 text-primary hover:bg-primary/20 hover:text-primary whitespace-nowrap">
                <Sparkles className="mr-2 h-4 w-4" />
                Make it more intense
            </Button>
            <Button variant="outline" size="sm" className="bg-card border-border whitespace-nowrap">
                <Bot className="mr-2 h-4 w-4" />
                Fix grammar
            </Button>
            <Button variant="outline" size="sm" className="bg-card border-border whitespace-nowrap">
                <Pilcrow className="mr-2 h-4 w-4" />
                Shorten
            </Button>
        </div>
      </main>

      <Sheet>
        <footer className="sticky bottom-0 bg-card border-t border-border p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Pilcrow />
            </Button>
            <Button variant="ghost" size="icon">
              <Plus />
            </Button>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <List />
              </Button>
            </SheetTrigger>
          </div>
          <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90">
            <Sparkles className="mr-2 h-5 w-5" />
            Ask AI
          </Button>
        </footer>

        <SheetContent side="bottom" className="rounded-t-2xl bg-card border-t-0 max-h-[60vh]">
          <div className="w-16 h-1.5 rounded-full bg-muted-foreground/30 mx-auto mb-4" />
          <SheetHeader>
            <SheetTitle className="text-2xl font-bold text-center">Book Structure</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-3 overflow-y-auto">
            {chapters.map((chapter, index) => (
                <div
                key={chapter.id}
                className={`flex items-center gap-4 p-4 rounded-xl ${
                    chapter.id === 3 ? 'bg-primary/20' : 'bg-background/50'
                }`}
                >
                <GripVertical className="text-muted-foreground" />
                <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Chapter {chapter.id}</p>
                    <h3 className={`font-semibold ${chapter.id === 3 ? 'text-primary' : 'text-foreground'}`}>
                    {chapter.title}
                    </h3>
                </div>
                {chapter.id === 3 ? (
                    <Edit className="h-5 w-5 text-primary" />
                ) : null}
                </div>
            ))}
            </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
