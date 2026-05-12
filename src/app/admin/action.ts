'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers'

const ADMIN_EMAILS = ['etec.douglas.eduardo@gmail.com']; // Replace with your actual admin email
const cookieStore = await cookies()

export async function updateGameState(isActive: boolean) {
  const supabase = await createClient(cookieStore);

  // 1. Verify authorization inside the action to prevent API abuse
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user || !user.email || !ADMIN_EMAILS.includes(user.email)) {
    throw new Error('Unauthorized access');
  }

  // 2. Update the game_state table
  // Assuming your game_state table has a single row with id = 1. 
  // Adjust the .eq() clause if your identifier is different (e.g., a specific UUID or string).
  const { error: updateError } = await supabase
    .from('game_state')
    .update({ is_active: isActive })
    .eq('id', 1);

  if (updateError) {
    console.error('Failed to update game state:', updateError);
    throw new Error('Failed to update game state');
  }

  // 3. Revalidate paths to ensure fresh data is shown across the app
  revalidatePath('/admin');
  revalidatePath('/scan/[id]', 'page');
}