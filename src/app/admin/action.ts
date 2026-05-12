// src/app/admin/action.ts
'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { ADMIN_EMAILS, GAME_STATE_ID } from '@/lib/constants';

export async function updateGameState(isActive: boolean) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user || !user.email || !ADMIN_EMAILS.includes(user.email)) {
    throw new Error('Acesso não autorizado');
  }

  const { error: updateError } = await supabase
    .from('game_state')
    .update({ is_active: isActive })
    .eq('id', GAME_STATE_ID);

  if (updateError) {
    throw new Error('Falha ao atualizar estado do jogo');
  }

  revalidatePath('/admin');
  revalidatePath('/scan/[id]', 'page');
}