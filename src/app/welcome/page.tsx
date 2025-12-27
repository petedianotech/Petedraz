
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function WelcomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground p-6">
      <header className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">
            PETEDRAZ
          </h1>
        </div>
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
          Skip
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center gap-8">
        <Carousel className="w-full max-w-xs">
          <CarouselContent>
            <CarouselItem>
              <div className="p-1">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-secondary/50 border border-secondary">
                  <Image
                    src="https://picsum.photos/seed/nehor/600/800"
                    alt="The Neon Horizon"
                    fill
                    className="object-cover"
                    data-ai-hint="book cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
                      <Sparkles className="w-3 h-3 mr-1.5" />
                      AI GENERATED
                    </Badge>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 text-left">
                    <h2 className="text-2xl font-bold text-white">The Neon Horizon</h2>
                    <p className="text-sm text-white/80">Chapter 1: The Awakening</p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          </CarouselContent>
        </Carousel>

        <div className="flex flex-col gap-2 max-w-sm">
          <h1 className="text-4xl font-bold">
            Turn Ideas into <span className="text-primary">Bestsellers</span>
          </h1>
          <p className="text-muted-foreground">
            Generate full chapters in seconds with our advanced AI engine. No writer's block allowed.
          </p>
        </div>

        <Button asChild size="lg" className="w-full max-w-sm text-lg py-6">
          <Link href="/documents/new">Create My First Book</Link>
        </Button>
      </main>
    </div>
  );
}
