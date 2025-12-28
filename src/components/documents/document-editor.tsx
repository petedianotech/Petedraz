'use client';

import {
  ArrowLeft,
  Wand,
  Clock,
  Check,
  Book,
  X,
  Smile,
  Minus,
  Plus,
  Edit,
  Sparkles,
  Upload
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useRouter } from 'next/navigation';

export function DocumentEditor({ documentId, children }: { documentId: string, children?: React.ReactNode }) {
  const router = useRouter();

  const handleExport = () => {
    router.push(`/documents/${documentId}/export`);
  };

  const defaultContent = (
    <div className="prose prose-invert max-w-none text-foreground/90 space-y-4 text-lg leading-relaxed">
      <p>
        The ancient trees loomed overhead, their
        twisted branches creating a canopy that
        blocked out the pale moonlight. Sarah
        adjusted her grip on the flashlight, the
        beam cutting a weak path through the
        encroaching darkness.
      </p>
      <p>
        She hesitated at the iron gates, the rust
        clinging to her gloves like dried blood. It
        was quieter than she remembered, a...
      </p>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-background z-10">
        <Link href="/dashboard" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <div className="text-center">
          <p className="text-xs text-primary font-bold">CHAPTER 4</p>
          <h1 className="text-xl font-bold">The Revelation</h1>
        </div>
        {documentId === 'draft' ? (
           <Button onClick={handleExport} variant="ghost" size="icon" className="bg-primary/20 text-primary rounded-full w-10 h-10">
              <Upload className="h-5 w-5" />
           </Button>
        ) : (
          <Button variant="ghost" size="icon" className="bg-primary/20 text-primary rounded-full w-10 h-10">
            <Wand className="h-5 w-5" />
          </Button>
        )}
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Last edited 2 mins ago</span>
        </div>
        
        {children || defaultContent}
      </main>

      <Sheet open={documentId !== 'draft'} onOpenChange={() => {}}>
        <SheetContent side="bottom" className="rounded-t-2xl bg-card border-none max-h-[60vh] p-0">
          <div className="w-16 h-1.5 rounded-full bg-muted-foreground/30 mx-auto my-3" />
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4">
              <Button variant="default" className="rounded-full h-10 px-6 bg-primary flex-shrink-0">
                <Wand className="mr-2 h-4 w-4" /> Style
              </Button>
              <Button variant="secondary" className="rounded-full h-10 px-6 bg-background flex-shrink-0">
                <Check className="mr-2 h-4 w-4" /> Grammar
              </Button>
              <Button variant="secondary" className="rounded-full h-10 px-6 bg-background flex-shrink-0">
                <Book className="mr-2 h-4 w-4" /> Plot
              </Button>
              <Button variant="secondary" className="rounded-full h-10 px-6 bg-background flex-shrink-0">
                <Smile className="mr-2 h-4 w-4" /> Characters
              </Button>
            </div>
            
            <Card className="bg-background rounded-xl">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-4">
                  <Sparkles className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg">Style Enhancement</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-4">
                <p className="text-muted-foreground text-sm">Stronger verb choice increases tension.</p>

                <div className="bg-card p-3 rounded-lg flex items-center gap-3">
                    <Minus className="h-5 w-5 text-red-500"/>
                    <span className="text-muted-foreground line-through">The wind howled</span>
                </div>
                <div className="bg-primary/20 p-3 rounded-lg flex items-center gap-3">
                    <Plus className="h-5 w-5 text-primary"/>
                    <span className="text-primary font-semibold">The gale shrieked</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" className="bg-card">
                        <Edit className="h-4 w-4 mr-2"/>
                        Edit
                    </Button>
                    <Button variant="outline" className="bg-card">
                        <X className="h-4 w-4 mr-2"/>
                        Reject
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90">
                        <Check className="h-4 w-4 mr-2"/>
                        Accept
                    </Button>
                </div>
              </CardContent>
            </Card>

          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
