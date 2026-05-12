import Link from "next/link";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";

export function ScanResult({ status, title, message }: { status: "success" | "warning" | "error", title: string, message: string }) {
  const icons = {
    success: <CheckCircle className="h-20 w-20 text-green-500 mb-6 mx-auto drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]" />,
    warning: <AlertTriangle className="h-20 w-20 text-yellow-500 mb-6 mx-auto drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]" />,
    error: <XCircle className="h-20 w-20 text-red-500 mb-6 mx-auto drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]" />
  };

  return (
    <main className="min-h-screen bg-background-primary flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-background-secondary p-8 rounded-3xl border border-outline-secondary/30 text-center shadow-xl">
        
        {icons[status]}
        
        <h1 className="font-aero text-2xl md:text-3xl text-content-primary mb-3">
          {title}
        </h1>
        
        <p className="text-content-secondary mb-8 text-base md:text-lg">
          {message}
        </p>
        
        <Link 
          href="/ranking" 
          className="inline-flex w-full justify-center items-center gap-2 rounded-xl bg-brand px-6 py-4 font-aero text-lg text-content-white transition-all hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
        >
          Ver o meu lugar no Ranking
        </Link>
      </div>
    </main>
  );
}