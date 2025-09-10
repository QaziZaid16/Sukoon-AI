'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { GenerateUrduShayariOutput } from '@/ai/flows/generate-urdu-shayari';
import { Separator } from '@/components/ui/separator';

type ShayariCardProps = {
  shayari: GenerateUrduShayariOutput | null;
  isLoading: boolean;
};

export default function ShayariCard({ shayari, isLoading }: ShayariCardProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    if (!shayari) return;

    const textToCopy = `
Urdu:
${shayari.urdu}

Hinglish:
${shayari.hinglish}

English:
${shayari.english}
        `.trim();

    navigator.clipboard.writeText(textToCopy);
    toast({
      title: 'Copied to clipboard!',
      description: 'You can now share the shayari.',
    });
  };

  if (isLoading && !shayari) {
    return (
      <Card className="min-h-[320px] w-full bg-card/50 border-border/50 flex flex-col justify-center">
        <CardContent className="p-6 space-y-6 text-center">
          <Skeleton className="h-8 w-3/4 mx-auto" />
          <Separator className="my-4 bg-border/30" />
          <Skeleton className="h-6 w-1/2 mx-auto" />
          <Separator className="my-4 bg-border/30" />
          <Skeleton className="h-5 w-5/6 mx-auto" />
        </CardContent>
      </Card>
    );
  }

  if (!shayari) {
    return null;
  }

  return (
    <Card className="w-full relative group bg-card/50 border-border/50 shadow-md transition-all">
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-4 right-4 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary/20"
        onClick={handleCopy}
      >
        <Copy className="h-4 w-4" />
        <span className="sr-only">Copy</span>
      </Button>

      <CardContent className="p-8 space-y-6 text-center">
        <div>
          <p
            lang="ur"
            dir="rtl"
            className="text-3xl font-urdu text-primary-foreground leading-relaxed"
          >
            {shayari.urdu}
          </p>
        </div>

        <Separator className="my-4 bg-border/50" />

        <div>
          <p className="text-xl font-headline text-primary-foreground/90 italic">
            {shayari.hinglish}
          </p>
        </div>

        <Separator className="my-4 bg-border/50" />

        <div>
          <p className="text-lg font-body text-primary-foreground/80">
            {shayari.english}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
