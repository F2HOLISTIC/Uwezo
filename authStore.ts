import { create } from "zustand"
import { supabase } from "../lib/supabase"
import type { Mtumiaji } from "../types"

interface AuthState {
  user: Mtumiaji | null
  loading: boolean
  setUser: (u: Mtumiaji | null) => void
  fetchProfile: (id: string) => Promise<void>
  signIn: (email: string, pw: string) => Promise<{error:string|null}>
  signOut: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user, loading: false }),

  fetchProfile: async (id) => {
    const { data } = await supabase.from("watumiaji").select("*").eq("id", id).single()
    if (!data || data.imefungwa) { await supabase.auth.signOut(); set({ user: null, loading: false }); return }
    set({ user: data as Mtumiaji, loading: false })
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: "Barua pepe au nywila si sahihi" }
    const { data: profile } = await supabase.from("watumiaji").select("*").eq("id", data.user.id).single()
    if (profile?.imefungwa) { await supabase.auth.signOut(); return { error: "Akaunti yako imefungwa. Wasiliana na msimamizi." } }
    set({ user: profile as Mtumiaji, loading: false })
    return { error: null }
  },

  signOut: async () => { await supabase.auth.signOut(); set({ user: null, loading: false }) },
}))
