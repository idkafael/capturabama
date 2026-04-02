import { supabase, supabaseConfigured } from './supabaseClient'

/**
 * Execute no Supabase (SQL Editor) antes de usar:
 *
 * create table public.leads (
 *   id uuid primary key default gen_random_uuid(),
 *   created_at timestamptz not null default now(),
 *   email text not null,
 *   telefone text not null,
 *   source text not null default 'oferta'
 * );
 *
 * alter table public.leads enable row level security;
 *
 * create policy "Permitir insert público de leads"
 *   on public.leads for insert
 *   to anon
 *   with check (true);
 */
export async function insertLead({ email, telefone }, options = {}) {
  const source = options.source ?? 'oferta'

  if (!supabaseConfigured || !supabase) {
    throw new Error(
      'Configuração incompleta: defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env'
    )
  }

  const { error } = await supabase.from('leads').insert({
    email: email.trim().toLowerCase(),
    telefone: telefone.trim(),
    source,
  })

  if (error) {
    const msg =
      error.code === '23505'
        ? 'Este e-mail já foi cadastrado.'
        : error.message || 'Não foi possível salvar seus dados.'
    throw new Error(msg)
  }
}
