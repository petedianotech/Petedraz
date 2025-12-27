
'use client';

import {
  ArrowLeft,
  ChevronRight,
  Moon,
  Bell,
  HardDrive,
  HelpCircle,
  Bug,
  ShieldCheck,
  Palette,
  CaseSensitive,
  Save,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const SettingsPage = () => {
  const settingsSections = [
    {
      title: 'AI Configuration',
      items: [
        { icon: Palette, text: 'Default Art Style', value: 'Cyberpunk' },
        { icon: CaseSensitive, text: 'Text Complexity', value: 'Creative' },
        { icon: Save, text: 'Auto-Save Generations', isToggle: true, toggled: true },
      ],
    },
    {
      title: 'App Preferences',
      items: [
        { icon: Moon, text: 'Theme', value: 'Dark Mode' },
        { icon: Bell, text: 'Notifications', value: '' },
        { icon: HardDrive, text: 'Storage & Cache', value: '240MB' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, text: 'Help Center', value: '' },
        { icon: Bug, text: 'Report a Bug', value: '' },
        { icon: ShieldCheck, text: 'Privacy Policy', value: '' },
      ],
    },
  ];
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground p-4">
      <header className="flex items-center justify-between mb-8">
        <Link href="/dashboard" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Settings</h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col gap-8">
        <Card className="bg-card p-4 rounded-2xl flex items-center gap-4">
          <div className="relative">
            <Image
              src="https://picsum.photos/seed/alex-writerman/80/80"
              alt="Alex Writerman"
              width={64}
              height={64}
              className="rounded-full"
              data-ai-hint="male portrait"
            />
            <Badge className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground text-xs px-2 py-0.5 border-2 border-card">
              PRO
            </Badge>
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-lg">Alex Writerman</h2>
            <p className="text-sm text-muted-foreground">alex@writerman.ai</p>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-card p-4 rounded-2xl text-center">
            <p className="text-3xl font-bold text-primary">450</p>
            <p className="text-sm text-muted-foreground">Tokens Left</p>
          </Card>
          <Card className="bg-card p-4 rounded-2xl text-center">
            <p className="text-3xl font-bold text-primary">12</p>
            <p className="text-sm text-muted-foreground">Books</p>
          </Card>
        </div>

        {settingsSections.map((section) => (
          <section key={section.title}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-2">{section.title}</h3>
            <Card className="bg-card p-2 rounded-2xl">
              {section.items.map((item, index) => (
                <div
                  key={item.text}
                  className={`flex items-center p-3 rounded-lg ${index !== section.items.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <item.icon className="h-5 w-5 mr-4 text-primary" />
                  <span className="flex-1 font-medium">{item.text}</span>
                  {item.isToggle ? (
                    <Switch checked={item.toggled} />
                  ) : (
                    <>
                      <span className="text-muted-foreground mr-2">{item.value}</span>
                      {item.value !== '' && <ChevronRight className="h-5 w-5 text-muted-foreground" />}
                    </>
                  )}
                </div>
              ))}
            </Card>
          </section>
        ))}

        <div className="mt-4">
          <Button variant="outline" className="w-full h-12 text-base border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary">
            Log Out
          </Button>
        </div>
      </main>

      <footer className="text-center mt-8 pb-4">
        <p className="text-sm text-muted-foreground">AI Book Maker v1.0.4</p>
        <p className="text-xs text-muted-foreground/50">
          Made with <span role="img" aria-label="heart">❤️</span> by TechForward
        </p>
      </footer>
    </div>
  );
};

export default SettingsPage;
