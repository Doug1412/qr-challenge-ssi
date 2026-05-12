import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/ranking'

  if (code) {
    // 1. Pega a instância de cookies do Next.js de forma assíncrona
    const cookieStore = await cookies()
    
    // 2. Passa os cookies como argumento para a função que cria o cliente
    const supabase = createClient(cookieStore)
    
    // 3. Troca o código temporário pela sessão definitiva
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Se der erro, manda de volta pro login com um aviso
  return NextResponse.redirect(`${origin}/?error=auth-failed`)
}