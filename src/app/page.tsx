"use client";

import { useState } from "react";

import { Button } from "../components/button";
import { Card } from "../components/card";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { createClient } from "../utils/supabase/client";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/ranking`,
      },
    });

    if (error) {
      setErrorMessage("Não foi possível iniciar o login com Google.");
      setIsLoading(false);
      return;
    }

    if (data.url) {
      window.location.assign(data.url);
      return;
    }

    setIsLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-primary">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <section className="w-full max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div className="flex flex-col justify-center gap-6">
              
              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl font-bold leading-tight text-content-white sm:text-5xl lg:text-6xl">
                  Encontre QR Codes físicos, some pontos e dispute o topo do ranking.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-content-secondary sm:text-xl">
                  Em cada QR Code encontrado, você acumula pontos. Vence quem somar mais e concluir a dinâmica no menor tempo.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <Button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  className="w-fit"
                >
                  {isLoading ? "Conectando..." : "Entrar com Google"}
                </Button>

                <p className="max-w-sm text-sm text-content-secondary">
                  Faça login com sua conta Google para começar a caçada e acompanhar sua pontuação em tempo real.
                </p>
              </div>

              {errorMessage && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3">
                  <p className="text-sm text-red-400">{errorMessage}</p>
                </div>
              )}
            </div>

            <Card className="border border-outline-primary/30 bg-background-secondary p-8 shadow-2xl shadow-black/20">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-content-secondary">
                    Como funciona
                  </p>
                  <h2 className="text-2xl font-bold text-content-white">
                    Uma dinâmica digital rápida e competitiva.
                  </h2>
                </div>

                <div className="space-y-4 border-t border-outline-primary/20 pt-6 text-content-secondary">
                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-content-white">
                      1
                    </div>
                    <p className="text-sm">Escaneie os QR Codes espalhados.</p>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-content-white">
                      2
                    </div>
                    <p className="text-sm">Cada QR Code escaneado vale 1 ponto</p>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-content-white">
                      3
                    </div>
                    <p className="text-sm">O ranking final considera pontos e tempo para desempate.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}