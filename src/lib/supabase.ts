import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// RF-01 / RNF-06: la app debe poder usarse sin cuenta y sin nube.
// Sin variables de entorno no se detiene la app: trabaja en modo local
// (progreso en localStorage) y solo el inicio de sesión queda desactivado.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  console.warn(
    'TEA PLAY en modo local: faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. ' +
      'Copia .env.example a .env para activar cuentas y sincronización.'
  )
}

export const supabase = createClient(
  supabaseUrl || 'http://localhost:54321',
  supabaseAnonKey || 'modo-local-sin-nube'
)
