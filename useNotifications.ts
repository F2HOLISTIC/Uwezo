import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"
import { useAuthStore } from "../store/authStore"
import type { Notification } from "../types"

export function useNotifications() {
  const { user } = useAuthStore()
  const [notifs, setNotifs] = useState<Notification[]>([])

  useEffect(() => {
    if (!user) return
    fetch()
    const ch = supabase.channel("notifs")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `mpokeaji_id=eq.${user.id}` },
        (p) => setNotifs(prev => [p.new as Notification, ...prev]))
      .subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [user])

  async function fetch() {
    if (!user) return
    const { data } = await supabase.from("notifications").select("*")
      .eq("mpokeaji_id", user.id).eq("imesomwa", false)
      .order("created_at", { ascending: false }).limit(15)
    if (data) setNotifs(data)
  }

  async function markRead(id: string) {
    await supabase.from("notifications").update({ imesomwa: true }).eq("id", id)
    setNotifs(prev => prev.filter(n => n.id !== id))
  }

  async function markAllRead() {
    if (!user) return
    await supabase.from("notifications").update({ imesomwa: true }).eq("mpokeaji_id", user.id).eq("imesomwa", false)
    setNotifs([])
  }

  return { notifs, markRead, markAllRead, count: notifs.length }
}
