import { Header } from '@/components/header';
import { PromptForge } from '@/components/prompt-forge';

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PromptForge />
      </main>
    </div>
  );
}
