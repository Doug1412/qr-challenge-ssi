import { cookies } from "next/headers";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { LogIn } from "lucide-react";
import { ScanResult } from "@/components/scanResult";

export default async function ScanPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const qrcode_id = resolvedParams.id;
  
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // 1. Verifica Autenticação
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return (
      <main className="min-h-screen bg-background-primary flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-background-secondary p-8 rounded-3xl border border-outline-secondary/30 text-center shadow-xl">
          <LogIn className="h-20 w-20 text-brand mb-6 mx-auto drop-shadow-[0_0_15px_rgba(150,56,255,0.3)]" />
          
          <h1 className="font-aero text-2xl md:text-3xl text-content-primary mb-3">
            Quase lá!
          </h1>
          
          <p className="text-content-secondary mb-8 text-base md:text-lg">
            Você encontrou um QR Code, mas precisa estar logado para garantir este ponto no ranking.
          </p>
          
          <Link 
            href={`/?next=/scan/${qrcode_id}`}
            className="inline-flex w-full justify-center items-center gap-2 rounded-xl bg-brand px-6 py-4 font-aero text-lg text-content-white transition-all hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
          >
            Fazer Login para Pontuar
          </Link>
        </div>
      </main>
    );
  }

  // 2. Verifica o Estado do Jogo (A dinâmica está a decorrer?)
  const { data: gameState } = await supabase
    .from("game_state")
    .select("is_active")
    .eq("id", 1)
    .single();

  if (!gameState?.is_active) {
    return <ScanResult 
      status="error" 
      title="A dinâmica está encerrada!" 
      message="Infelizmente o tempo acabou ou a organização pausou o jogo." 
    />;
  }

  // 3. Verifica se o QR Code existe e está ativo no banco
  const { data: qrCode } = await supabase
    .from("qrcodes")
    .select("points, description")
    .eq("id", qrcode_id)
    .eq("is_active", true)
    .single();

  if (!qrCode) {
     return <ScanResult 
       status="error" 
       title="QR Code Inválido" 
       message="Este QR Code não existe no sistema ou foi desativado." 
     />;
  }

  // 4. Verifica se o aluno já fez scan deste QR Code
  const { data: existingScan } = await supabase
    .from("scans")
    .select("id")
    .eq("user_id", user.id)
    .eq("qrcode_id", qrcode_id)
    .single();

  if (existingScan) {
    return <ScanResult 
      status="warning" 
      title="Você já encontrou este QR Code!" 
      message="Este local já foi registado. Vá à procura dos próximos espalhados pela escola." 
    />;
  }

  // 5. Tudo válido! Regista o scan no banco de dados
  const { error: insertError } = await supabase
    .from("scans")
    .insert({ user_id: user.id, qrcode_id: qrcode_id });

  if (insertError) {
    console.error("Erro ao registar scan:", insertError);
    return <ScanResult 
      status="error" 
      title="Erro de Conexão" 
      message="Não foi possível registar o seu ponto agora. Tente novamente." 
    />;
  }

  // 6. SUCESSO!
  return <ScanResult 
    status="success" 
    title={`QR Code encontrado! +${qrCode.points} Ponto(s)`} 
    message={`Fantástico! Você encontrou o ponto: ${qrCode.description}`} 
  />;
}