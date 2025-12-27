'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Bell, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const projects = [
  {
    id: "proj-1",
    title: "The Martian Colony",
    status: "Generating...",
    progress: 70,
    imageUrl: "https://picsum.photos/seed/martian/200/300",
    imageHint: "sci-fi book cover"
  },
  {
    id: "proj-2",
    title: "Recipes of the Future",
    status: "Draft",
    details: "Edited 2h ago • 12k words",
    imageUrl: "https://picsum.photos/seed/recipes/200/300",
    imageHint: "cookbook cover"
  },
  {
    id: "proj-3",
    title: "Bedtime Stories",
    status: "Published",
    details: "Published 1d ago • 5k words",
    imageUrl: "https://picsum.photos/seed/bedtime/200/300",
    imageHint: "childrens book cover"
  },
  {
    id: "proj-4",
    title: "The Ethics of AI",
    status: "Draft",
    details: "Edited 5d ago • 25k words",
    imageUrl: "https://picsum.photos/seed/ethics/200/300",
    imageHint: "tech book cover"
  },
];

const statusVariant: { [key: string]: "default" | "secondary" | "outline" | "destructive" } = {
  'Published': 'default',
  'Generating...': 'secondary',
  'Draft': 'outline',
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-10 w-10 border-2 border-green-500 p-0.5">
            <AvatarImage src="https://picsum.photos/seed/peter/40/40" alt="Peter Damiano" />
            <AvatarFallback>P</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <h1 className="text-xl font-bold">Peter Damiano</h1>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-6 w-6" />
        </Button>
      </header>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search projects..." className="pl-10 h-12 rounded-lg bg-card" />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4">
        <Button size="lg" className="rounded-full h-10 px-6">All</Button>
        <Button size="lg" variant="secondary" className="rounded-full bg-card h-10 px-6">Drafts</Button>
        <Button size="lg" variant="secondary" className="rounded-full bg-card h-10 px-6">Generating</Button>
        <Button size="lg" variant="secondary" className="rounded-full bg-card h-10 px-6">Published</Button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Recent Projects</h2>
          <Link href="/documents" className="text-primary font-semibold text-sm">
            View All
          </Link>
        </div>
        <div className="grid gap-4">
          {projects.map((project) => (
            <Card key={project.id} className="bg-card p-4 rounded-xl shadow-md">
              <CardContent className="flex items-center gap-4 p-0">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  width={64}
                  height={96}
                  className="rounded-md aspect-[2/3] object-cover"
                  data-ai-hint={project.imageHint}
                />
                <div className="flex-1 space-y-1">
                  <h3 className="font-bold text-lg">{project.title}</h3>
                  {project.progress !== undefined ? (
                    <>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <Badge variant={statusVariant[project.status]} className="text-primary border-primary/50 bg-primary/20">{project.status}</Badge>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-muted-foreground">{project.details}</p>
                      <Badge variant={project.status === 'Published' ? 'secondary' : 'outline'} className={project.status === 'Published' ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}>
                        {project.status}
                      </Badge>
                    </>
                  )}
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
