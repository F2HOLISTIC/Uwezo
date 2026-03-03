import { useEffect } from "react"
import { supabase } from "../lib/supabase"
import { useAuthStore } from "../store/authStore"

export function useAuth() {
  const store = useAuthStore()
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      session?.user ? store.fetchProfile(session.user.id) : store.setUser(null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      session?.user ? store.fetchProfile(session.user.id) : store.setUser(null)
    })
    return () => subscription.unsubscribe()
  }, [])
  return store
}
