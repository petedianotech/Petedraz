import Link from 'next/link';
import { Home, Compass, Users, Settings, BookPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '#', icon: Compass, label: 'Templates' },
    { href: '#', icon: Users, label: 'Community' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 pb-24">{children}</main>
      
      <Link href="/documents/new" className="fixed bottom-20 right-6 z-10">
        <Button size="lg" className="rounded-full h-16 w-36 text-lg shadow-lg">
          <BookPlus className="mr-2 h-6 w-6" />
          New Book
        </Button>
      </Link>

      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-10">
        <div className="flex justify-around h-16 items-center">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} passHref>
              <div
                className={cn(
                  'flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary',
                  // This is a placeholder for active link styling.
                  // You might want to use usePathname() hook from next/navigation for real active state.
                  item.href === '/dashboard' ? 'text-primary' : '' 
                )}
              >
                <item.icon className="h-6 w-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
