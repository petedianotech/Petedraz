'use client';

import { ArrowLeft, Upload, FileText, Book, Lock, UploadCloud, HelpCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';

const ExportPage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground p-4 md:p-6">
      <header className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold">Export & Publish</h1>
        <Button variant="ghost" size="icon" disabled>
          <Upload className="h-6 w-6" />
        </Button>
      </header>

      <main className="flex-1 flex flex-col items-center gap-8">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="relative">
            <Image
              src="https://picsum.photos/seed/future-of-ai/200/280"
              alt="The Future of AI book cover"
              width={160}
              height={224}
              className="rounded-lg shadow-2xl"
              data-ai-hint="book cover"
            />
            <div className="absolute -bottom-3 -right-3 bg-green-500 rounded-full p-1 border-4 border-background">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold mt-4">The Future of AI</h2>
          <p className="text-muted-foreground">120 Pages • Generated just now</p>
          <div className="flex items-center gap-2 text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400"></span>
            Ready for export
          </div>
        </div>

        <div className="w-full max-w-md space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4">Export Files</h3>
            <div className="space-y-3">
              <Card className="bg-card p-4 flex items-center justify-between rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-red-500/20 text-red-400 p-3 rounded-lg">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">PDF Document</p>
                    <p className="text-sm text-muted-foreground">Best for print (15 MB)</p>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90">Export</Button>
              </Card>

              <Card className="bg-card p-4 flex items-center justify-between rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/20 text-orange-400 p-3 rounded-lg">
                    <Book className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">ePub E-book</p>
                    <p className="text-sm text-muted-foreground">For Apple Books & Kobo</p>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90">Export</Button>
              </Card>

              <Card className="bg-card p-4 flex items-center justify-between rounded-xl opacity-60">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500/20 text-blue-400 p-3 rounded-lg">
                    <Book className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold flex items-center">
                      Kindle Mobi <Lock className="h-3 w-3 ml-2" />
                    </p>
                    <p className="text-sm text-muted-foreground">Legacy Kindle format</p>
                  </div>
                </div>
                <Button variant="secondary" className="bg-muted text-muted-foreground" disabled>Upgrade</Button>
              </Card>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4">Publish to Platform</h3>
            <div className="space-y-3">
              <Card className="bg-card p-4 flex items-center justify-between rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-500/20 text-yellow-400 p-3 rounded-lg">
                    <UploadCloud className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Amazon KDP</p>
                    <p className="text-sm text-muted-foreground">Direct Kindle Upload</p>
                  </div>
                </div>
                <Button variant="outline">Connect</Button>
              </Card>

              <Card className="bg-card p-4 flex items-center justify-between rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/20 text-orange-400 p-3 rounded-lg">
                    <Book className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Wattpad</p>
                    <p className="text-sm text-muted-foreground">Serialize your story</p>
                  </div>
                </div>
                <Button variant="secondary" className="bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30">Ready</Button>
              </Card>
            </div>
          </section>
        </div>
      </main>

      <footer className="text-center mt-8 pb-4">
        <Link href="#" className="text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-2">
          <HelpCircle className="h-4 w-4" />
          Need help with formatting? View Guide
        </Link>
      </footer>
    </div>
  );
};

export default ExportPage;
