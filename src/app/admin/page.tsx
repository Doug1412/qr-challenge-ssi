import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { Card } from '@/components/card';
import { ToggleClient } from './toggle-client';
import { cookies } from 'next/headers'
import { ADMIN_EMAILS, GAME_STATE_ID } from '@/lib/constants'; // Importação aqui
import { Navbar } from '@/components/navbar';
import { Footer } from "@/components/footer";

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !user.email || !ADMIN_EMAILS.includes(user.email)) {
    redirect('/ranking');
  }

  const { data: gameState } = await supabase
    .from('game_state')
    .select('is_active')
    .eq('id', GAME_STATE_ID)
    .single();

  const isActive = gameState?.is_active ?? false;

  return (
     <div className="flex min-h-screen flex-col bg-background-primary">
      <Navbar />
      <main className="min-h-screen flex items-center justify-center bg-background-primary p-4">
      <Card className="w-full max-w-lg bg-background-secondary border border-outline-primary p-6 shadow-lg">
        
        <header className="mb-8 text-center border-b border-outline-primary pb-6">
          <h1 className="font-aero text-3xl text-brand mb-2">
            Painel de Administração
          </h1>
          <p className="text-content-secondary text-sm">
            Bem-vindo, {user.email}. Use os controles abaixo para gerenciar o estado do QR Challenge.
          </p>
        </header>

        <section>
          <h2 className="font-aero text-xl text-content-primary mb-2">
            Controle da Dinâmica
          </h2>
          <p className="text-content-secondary text-sm mb-4">
            Ao encerrar a dinâmica, nenhum usuário poderá registrar novos QR Codes, mas o ranking continuará acessível.
          </p>
          
          <ToggleClient initialStatus={isActive} />
        </section>

      </Card>
    </main>
      <Footer />
    </div>
  );
}