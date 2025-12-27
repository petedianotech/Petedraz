'use client';

import { ArrowLeft, Search, Plus, Star, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const templates = [
  {
    title: 'Cyberpunk City',
    category: 'Sci-Fi',
    uses: '2.4k uses',
    isPro: true,
    imageUrl: 'https://picsum.photos/seed/cyberpunk/400/500',
    imageHint: 'cyberpunk city skyline',
  },
  {
    title: 'Fairytale Classic',
    category: 'Fantasy',
    uses: 'Free',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/fairytale/400/500',
    imageHint: 'enchanted forest tree',
  },
  {
    title: 'Modern Memoir',
    category: 'Non-Fiction',
    uses: 'Free',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/memoir/400/500',
    imageHint: 'open book abstract',
  },
  {
    title: 'Dark Mystery',
    category: 'Thriller',
    uses: '850 uses',
    isPro: true,
    imageUrl: 'https://picsum.photos/seed/mystery/400/500',
    imageHint: 'person in foggy forest',
  },
  {
    title: 'Space Opera',
    category: 'Sci-Fi',
    uses: '3.1k uses',
    isPro: true,
    imageUrl: 'https://picsum.photos/seed/space/400/500',
    imageHint: 'galaxy nebula',
  },
  {
    title: 'Comic Book',
    category: 'Graphic Novel',
    uses: 'Free',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/comic/400/500',
    imageHint: 'comic book texture',
  },
];

const filters = ['Trending', 'Fantasy', 'Sci-Fi', 'Romance'];

export default function TemplatesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground p-4 md:p-6 relative">
      <header className="flex items-center justify-between mb-6">
        <Link href="/dashboard" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Templates</h1>
        <Button variant="ghost" size="icon">
          <Search className="h-6 w-6" />
        </Button>
      </header>

      <main className="flex-1 space-y-8">
        <section>
          <h2 className="text-3xl font-bold">Start Creating</h2>
          <p className="text-muted-foreground mt-1">
            Select a style for your AI story or start from scratch.
          </p>
          <Button variant="secondary" className="w-full mt-4 h-12 bg-card border border-border justify-start text-base">
            <Plus className="h-5 w-5 mr-3" />
            Start Blank Project
          </Button>
        </section>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {filters.map((filter, index) => (
            <Button
              key={filter}
              variant={index === 0 ? 'default' : 'secondary'}
              className="rounded-full h-10 px-6 bg-card data-[variant=default]:bg-primary"
            >
              {filter}
            </Button>
          ))}
        </div>

        <section>
          <div className="grid grid-cols-2 gap-4">
            {templates.map((template) => (
              <Link href="/documents/new" key={template.title} className="space-y-2">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                  <Image
                    src={template.imageUrl}
                    alt={template.title}
                    fill
                    className="object-cover"
                    data-ai-hint={template.imageHint}
                  />
                  {template.isPro && (
                    <Badge className="absolute top-2 left-2 bg-black/70 text-white border-none">
                      <Star className="h-3 w-3 mr-1 text-yellow-400 fill-yellow-400" />
                      PRO
                    </Badge>
                  )}
                </div>
                <div>
                  <h3 className="font-bold">{template.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {template.category} • {template.uses}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      
      <Button size="icon" className="fixed bottom-24 right-6 z-10 rounded-full h-16 w-16 bg-primary shadow-lg shadow-primary/40">
        <Sparkles className="h-8 w-8" />
      </Button>
    </div>
  );
}
