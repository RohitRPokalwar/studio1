import { ShieldCheck } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="flex items-center gap-2 mb-8">
        <ShieldCheck className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-headline font-bold text-primary">Resilience Hub</h1>
      </div>
      {children}
    </main>
  );
}
