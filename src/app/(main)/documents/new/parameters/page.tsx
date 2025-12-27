'use client';

import { useState } from 'react';
import { ArrowLeft, Plus, Sparkles, Wand, Lightbulb, Edit, Dices, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const initialCharacters = [
  {
    name: 'Aria Vance',
    role: 'Protagonist',
    imageUrl: 'https://picsum.photos/seed/aria/200/280',
    imageHint: 'female protagonist portrait',
  },
  {
    name: 'Kael',
    role: 'Antagonist',
    imageUrl: 'https://picsum.photos/seed/kael/200/280',
    imageHint: 'male antagonist portrait',
  },
];

const StoryParametersPage = () => {
  const [characters, setCharacters] = useState(initialCharacters);
  const [traits, setTraits] = useState(['Brave', 'Loyal']);
  
  const removeTrait = (traitToRemove: string) => {
    setTraits(traits.filter(trait => trait !== traitToRemove));
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground p-4 md:p-6">
      <header className="flex items-center justify-between mb-6">
        <Link href="/documents/new" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Story Parameters</h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 space-y-8">
        <div className="space-y-2">
            <div className='flex justify-between items-center text-sm mb-2'>
                <p className='text-primary font-semibold'>STEP 2 OF 4</p>
                <p className='text-muted-foreground'>Building Components</p>
            </div>
          <Progress value={40} className="h-2" />
        </div>
        
        <Tabs defaultValue="characters" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-card p-1 h-12 rounded-lg">
            <TabsTrigger value="characters" className="h-full">Characters</TabsTrigger>
            <TabsTrigger value="world" className="h-full">World</TabsTrigger>
            <TabsTrigger value="plot" className="h-full">Plot</TabsTrigger>
          </TabsList>
          <TabsContent value="characters" className="mt-6">
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Cast of Characters</h2>
                <Link href="#" className="text-primary text-sm font-semibold">View All</Link>
              </div>

              <div className="grid grid-cols-12 gap-4 -mx-4 px-4 overflow-x-auto pb-4 [scrollbar-width:none]">
                <div className="col-span-4">
                  <div className="flex flex-col items-center justify-center gap-2 aspect-[3/4] w-full rounded-2xl border-2 border-dashed border-primary/50 bg-primary/10 text-primary p-4">
                    <div className='bg-primary/20 p-3 rounded-full'>
                      <Plus className="h-6 w-6" />
                    </div>
                    <span className="font-semibold">Add New</span>
                  </div>
                </div>
                {characters.map((char) => (
                  <div key={char.name} className="col-span-4">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                      <Image
                        src={char.imageUrl}
                        alt={char.name}
                        fill
                        className="object-cover"
                        data-ai-hint={char.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-left text-white">
                        <h3 className="font-bold">{char.name}</h3>
                        <p className="text-xs text-white/80">{char.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            
            <section className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Character DNA</h2>
                <Button variant="link" size="sm" className="text-primary gap-2">
                  <Sparkles className="h-4 w-4" />
                  Auto-Fill
                </Button>
              </div>
              <Card className="bg-card p-4 rounded-xl space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground">CHARACTER NAME</label>
                    <div className="relative">
                        <Input defaultValue="Aria Vance" className="bg-background h-12 mt-1 pr-10" />
                        <Dices className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary"/>
                    </div>
                  </div>
                  <div className='grid grid-cols-2 gap-4'>
                      <div>
                        <label className="text-xs font-semibold text-muted-foreground">ROLE</label>
                        <Select defaultValue='protagonist'>
                            <SelectTrigger className="w-full bg-background h-12 mt-1">
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="protagonist">Protagonist</SelectItem>
                                <SelectItem value="antagonist">Antagonist</SelectItem>
                                <SelectItem value="supporting">Supporting</SelectItem>
                            </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-muted-foreground">ARCHETYPE</label>
                         <Select defaultValue='hero'>
                            <SelectTrigger className="w-full bg-background h-12 mt-1">
                                <SelectValue placeholder="Select archetype" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="hero">The Hero</SelectItem>
                                <SelectItem value="mentor">The Mentor</SelectItem>
                                <SelectItem value="trickster">The Trickster</SelectItem>
                            </SelectContent>
                        </Select>
                      </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground">PERSONALITY TRAITS</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {traits.map(trait => (
                          <Badge key={trait} variant="outline" className="bg-primary/20 border-primary/50 text-primary py-1 px-3">
                            {trait} 
                            <button onClick={() => removeTrait(trait)} className='ml-1.5'>
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                        <Button variant="outline" size="sm" className="border-dashed border-primary/50 text-primary">
                            <Plus className="h-4 w-4 mr-1"/> Add Trait
                        </Button>
                    </div>
                  </div>
                  <Button size="lg" className="w-full h-14 text-lg bg-primary hover:bg-primary/90">
                    <Wand className="mr-2 h-5 w-5" />
                    Generate Preview
                </Button>
              </Card>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold mb-4">Key Plot Points</h2>
              <Card className="bg-card p-4 rounded-xl flex items-start gap-4">
                  <div className="bg-yellow-500/20 text-yellow-400 p-3 rounded-lg mt-1">
                      <Lightbulb className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                      <p className="text-sm font-semibold text-muted-foreground">INCITING INCIDENT</p>
                      <p>The protagonist discovers a hidden artifact that reveals the truth about...</p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <Edit className="h-4 w-4" />
                  </Button>
              </Card>
            </section>

          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default StoryParametersPage;
