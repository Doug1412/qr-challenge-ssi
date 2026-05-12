'use client';

import { useState, useTransition } from 'react';
import { updateGameState } from './action';
import { Button } from '@/components/button';

interface ToggleClientProps {
  initialStatus: boolean;
}

export function ToggleClient({ initialStatus }: ToggleClientProps) {
  const [isPending, startTransition] = useTransition();
  const [optimisticStatus, setOptimisticStatus] = useState(initialStatus);

  const handleToggle = (newStatus: boolean) => {
    // If it's already in the desired state, do nothing
    if (optimisticStatus === newStatus) return;

    // Optimistically update the UI before the server responds
    setOptimisticStatus(newStatus);

    startTransition(async () => {
      try {
        await updateGameState(newStatus);
      } catch (error) {
        // Revert to initial state if the server action fails
        setOptimisticStatus(initialStatus);
        alert('Erro ao atualizar o status da dinâmica.');
      }
    });
  };

  return (
    <div className="flex flex-col gap-6 mt-4">
      <div className="flex items-center gap-2">
        <span className="text-content-primary">Status atual:</span>
        <span
          className={`font-aero px-3 py-1 rounded border ${
            optimisticStatus
              ? 'bg-brand/20 text-brand border-brand'
              : 'bg-background-secondary text-content-secondary border-outline-primary'
          }`}
        >
          {optimisticStatus ? 'ATIVO' : 'INATIVO'}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={() => handleToggle(true)}
          disabled={isPending || optimisticStatus === true}
          className={`w-full ${
            optimisticStatus
              ? 'bg-background-secondary text-content-secondary border border-outline-primary cursor-not-allowed'
              : 'bg-brand hover:bg-brand-dark text-content-white'
          }`}
        >
          {isPending && !optimisticStatus ? 'Iniciando...' : 'Iniciar Dinâmica'}
        </Button>

        <Button
          onClick={() => handleToggle(false)}
          disabled={isPending || optimisticStatus === false}
          className={`w-full ${
            !optimisticStatus
              ? 'bg-background-secondary text-content-secondary border border-outline-primary cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-700 text-content-white border border-red-800' 
              // Note: used standard tailwind red here as it's a destructive action, modify if you have a specific brand destructive color
          }`}
        >
          {isPending && optimisticStatus ? 'Encerrando...' : 'Encerrar Dinâmica'}
        </Button>
      </div>
    </div>
  );
}