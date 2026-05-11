import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { Card } from "@/components/card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

interface LeaderboardEntry {
  user_id: string;
  name: string;
  avatar_url: string;
  total_score: number;
  last_scan_at: string;
}

export default async function RankingPage() {
  // Await cookies conforme exigido no Next.js 15
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // 1. Verificar Autenticação
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    redirect("/");
  }

  // 2. Buscar dados do Leaderboard (View SQL)
  const { data: leaderboardData, error: dbError } = await supabase
    .from("leaderboard")
    .select("*")
    .order("total_score", { ascending: false })
    .order("last_scan_at", { ascending: true })
    .returns<LeaderboardEntry[]>();

  return (
    <div className="flex min-h-screen flex-col bg-background-primary">
      <Navbar />

      <main className="flex-grow p-6 md:p-12">
        <div className="mx-auto max-w-2xl">
          <header className="mb-8 text-center">
            <h1 className="font-aero text-3xl font-bold text-content-primary sm:text-4xl">
              Ranking do Evento
            </h1>
            <p className="mt-2 text-content-secondary">
              Encontre os QR Codes e suba no placar!
            </p>
          </header>

          <section className="flex flex-col gap-4">
            {dbError && (
              <p className="text-center text-red-500">
                Erro ao carregar o ranking. Tente novamente mais tarde.
              </p>
            )}

            {!dbError && leaderboardData?.length === 0 && (
              <Card className="border border-outline-primary text-center">
                <p className="text-content-primary">
                  Nenhum jogador pontuou ainda. Seja o primeiro!
                </p>
              </Card>
            )}

            {!dbError && leaderboardData?.map((player, index) => {
              const isTopThree = index < 3;
              const rankPosition = index + 1;

              return (
                <Card
                  key={player.user_id}
                  className={`flex items-center justify-between border ${
                    isTopThree ? "border-brand" : "border-outline-primary"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank Position Badge */}
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                      isTopThree ? "bg-brand text-content-white" : "bg-background-primary text-content-secondary"
                    }`}>
                      {rankPosition}º
                    </div>

                    {/* Avatar */}
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-outline-primary bg-background-primary">
                      {player.avatar_url ? (
                        <Image
                          src={player.avatar_url}
                          alt={`Foto de perfil de ${player.name}`}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-content-secondary">
                          {player.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>

                    {/* Informações do Jogador */}
                    <div className="flex flex-col">
                      <span className="font-semibold text-content-primary line-clamp-1">
                        {player.name}
                      </span>
                      {player.user_id === user.id && (
                        <span className="text-xs text-brand font-semibold">
                          Você
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Pontuação */}
                  <div className="flex flex-col items-end">
                    <span className="font-aero text-xl font-bold text-content-primary">
                      {player.total_score}
                    </span>
                    <span className="text-xs text-content-secondary">
                      {player.total_score === 1 ? "Ponto" : "Pontos"}
                    </span>
                  </div>
                </Card>
              );
            })}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}