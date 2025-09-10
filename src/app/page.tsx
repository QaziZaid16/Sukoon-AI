import ShayariGenerator from '@/components/shayari-generator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-5xl md:text-6xl font-headline text-primary">Sukoon AI</h1>
          <p className="text-lg mt-2 text-primary-foreground/80 font-body">
            Discover soulful Urdu poetry, crafted by AI.
          </p>
        </header>
        <ShayariGenerator />
      </div>
    </main>
  );
}
