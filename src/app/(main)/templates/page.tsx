'use client';

import { ArrowLeft, Search, Plus, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const templates = [
  {
    title: 'Cyberpunk City',
    category: 'Sci-Fi',
    uses: '2.4k uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/cyberpunk-future/400/500',
    imageHint: 'cyberpunk city',
  },
  {
    title: 'Fairytale Classic',
    category: 'Fantasy',
    uses: '1.8k uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/fairytale-kingdom/400/500',
    imageHint: 'enchanted forest',
  },
  {
    title: 'Modern Memoir',
    category: 'Non-Fiction',
    uses: 'Free',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/modern-memoir/400/500',
    imageHint: 'open book',
  },
  {
    title: 'Dark Mystery',
    category: 'Thriller',
    uses: '850 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/dark-mystery/400/500',
    imageHint: 'foggy forest',
  },
  {
    title: 'Space Opera',
    category: 'Sci-Fi',
    uses: '3.1k uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/space-opera/400/500',
    imageHint: 'galaxy nebula',
  },
  {
    title: 'Comic Book',
    category: 'Graphic Novel',
    uses: 'Free',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/comic-style/400/500',
    imageHint: 'comic texture',
  },
  {
    title: 'Historical Epic',
    category: 'History',
    uses: '1.2k uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/historical-epic/400/500',
    imageHint: 'ancient battle',
  },
  {
    title: 'Cozy Romance',
    category: 'Romance',
    uses: '2.9k uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/cozy-romance/400/500',
    imageHint: 'couple cafe',
  },
  {
    title: 'Apocalyptic Survival',
    category: 'Sci-Fi',
    uses: '980 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/apocalyptic-world/400/500',
    imageHint: 'ruined city',
  },
  {
    title: 'High-Fantasy Quest',
    category: 'Fantasy',
    uses: '4.2k uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/fantasy-quest/400/500',
    imageHint: 'dragon mountain',
  },
];

const filters = ['Trending', 'Fantasy', 'Sci-Fi', 'Romance', 'History'];

export default function TemplatesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground p-4 md:p-6">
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
          <Button asChild variant="secondary" className="w-full mt-4 h-12 bg-card border border-border justify-start text-base">
            <Link href="/documents/new">
              <Plus className="h-5 w-5 mr-3" />
              Start Blank Project
            </Link>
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
    </div>
  );
}
