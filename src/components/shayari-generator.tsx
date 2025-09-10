'use client';

import { useState, useTransition, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import ShayariCard from '@/components/shayari-card';
import { getShayariAction } from '@/app/actions';
import type { GenerateUrduShayariOutput } from '@/ai/flows/generate-urdu-shayari';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MOODS = ['Love', 'Sadness', 'Hope', 'Mystery', 'Spirituality', 'Pain', 'Joy', 'Reflection'];

export default function ShayariGenerator() {
  const [isPending, startTransition] = useTransition();
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [shayari, setShayari] = useState<GenerateUrduShayariOutput | null>(null);
  const { toast } = useToast();

  const handleMoodToggle = (mood: string) => {
    setSelectedMoods(prev =>
      prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]
    );
  };

  const handleGenerate = () => {
    startTransition(async () => {
      try {
        const result = await getShayariAction({ moods: selectedMoods });
        setShayari(result);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: (error as Error).message,
        });
      }
    });
  };

  useEffect(() => {
    // Generate initial shayari on mount
    if (!shayari) {
      handleGenerate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-8">
      <Card className="p-6 bg-card/50 border-border/50">
        <h2 className="text-lg font-headline text-primary text-center mb-4">Select a Mood</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {MOODS.map(mood => (
            <Button
              key={mood}
              variant={selectedMoods.includes(mood) ? 'default' : 'outline'}
              onClick={() => handleMoodToggle(mood)}
              className="border-primary/50 hover:bg-primary/20 hover:text-primary-foreground"
            >
              {mood}
            </Button>
          ))}
        </div>
      </Card>

      <div className="text-center">
        <Button
          size="lg"
          onClick={handleGenerate}
          disabled={isPending}
          className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-full shadow-lg transform hover:scale-105 transition-transform"
        >
          {isPending ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-5 w-5" />
          )}
          Generate Shayari
        </Button>
      </div>

      <ShayariCard shayari={shayari} isLoading={isPending || !shayari} />
    </div>
  );
}
