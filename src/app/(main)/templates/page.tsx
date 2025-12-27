
'use client';

import { ArrowLeft, Search, Plus, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const templates = [
  {
    title: 'Galactic Frontier',
    category: 'Sci-Fi',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/galactic-frontier/400/500',
    imageHint: 'space exploration planet',
  },
  {
    title: 'Whispering Woods',
    category: 'Fantasy',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/whispering-woods/400/500',
    imageHint: 'mystical forest magic',
  },
  {
    title: 'Neon Noir',
    category: 'Sci-Fi',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/neon-noir/400/500',
    imageHint: 'cyberpunk detective rain',
  },
  {
    title: 'Kingdoms of Ash',
    category: 'Fantasy',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/kingdoms-of-ash/400/500',
    imageHint: 'dark fantasy castle',
  },
  {
    title: 'Love in Lanterns',
    category: 'Romance',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/love-in-lanterns/400/500',
    imageHint: 'romantic couple lights',
  },
  {
    title: 'Starlit Serenade',
    category: 'Romance',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/starlit-serenade/400/500',
    imageHint: 'couple stars night',
  },
  {
    title: 'The Crimson Crown',
    category: 'History',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/crimson-crown/400/500',
    imageHint: 'royal court intrigue',
  },
  {
    title: 'Echoes of the Empire',
    category: 'History',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/echoes-empire/400/500',
    imageHint: 'ancient ruins coliseum',
  },
  {
    title: 'Arcane Ascendants',
    category: 'Trending',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/arcane-ascendants/400/500',
    imageHint: 'sorcerers magic duel',
  },
  {
    title: 'Solar Punk Saga',
    category: 'Trending',
    uses: '0 uses',
    isPro: false,
    imageUrl: 'https://picsum.photos/seed/solar-punk-saga/400/500',
    imageHint: 'futuristic city nature',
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
                    {template.uses}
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
