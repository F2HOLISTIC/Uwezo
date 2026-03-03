import { useState, useEffect } from "react"
import { supabase } from "../../lib/supabase"
import { useAuthStore } from "../../store/authStore"
import StatCard from "../../components/common/StatCard"
import Empty from "../../components/common/Empty"

export default function MmilikiDashboard() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState({ wanafunzi:0, walimu:0, pending:0, mapato:0 })
  const [loading, setLoading] = useState(true)
  const [malipo, setMalipo] = useState<any[]>([])
  const [confirming, setConfirming] = useState<string|null>(null)

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    const [w, wl, m, map] = await Promise.all([
      supabase.from("wanafunzi").select("id",{count:"exact"}).eq("amehitimu",false),
      supabase.from("watumiaji").select("id",{count:"exact"}).eq("role","mwalimu").eq("imefungwa",false),
      supabase.from("malipo").select("id",{count:"exact"}).eq("hali","inasubiri"),
      supabase.from("malipo").select("kiasi_kilicholipwa").eq("hali","imethibitishwa")
        .gte("created_at", new Date().toISOString().split("T")[0])
    ])
    const jumla = map.data?.reduce((s:number,r:any)=>s+(r.kiasi_kilicholipwa||0),0)||0
    setStats({ wanafunzi:w.count||0, walimu:wl.count||0, pending:m.count||0, mapato:jumla })

    const { data } = await supabase.from("malipo")
      .select("*,mwanafunzi:wanafunzi(jina_la_kwanza,jina_la_ukoo,darasa:madarasa(jina_kamili))")
      .eq("hali","inasubiri").order("created_at",{ascending:false}).limit(8)
    if (data) setMalipo(data)
    setLoading(false)
  }

  async function thibitisha(id: string) {
    if (!user) return
    setConfirming(id)
    await supabase.from("malipo").update({
      hali:"imethibitishwa", imethibitishwa_na:user.id,
      tarehe_kuthibitisha: new Date().toISOString()
    }).eq("id",id)
    setConfirming(null)
    fetchAll()
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Welcome */}
      <div className="rounded-2xl p-6 relative overflow-hidden"
        style={{background:"linear-gradient(135deg,#0b2138,#102a48)",border:"1px solid rgba(240,180,41,0.15)"}}>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl opacity-10">👑</div>
        <p className="text-sm font-medium mb-1" style={{color:"#f0b429"}}>Karibu tena,</p>
        <h2 className="font-display font-black text-white text-2xl">{user?.jina_kamili}</h2>
        <p className="text-sm mt-1" style={{color:"rgba(226,234,245,0.5)"}}>
          {new Date().toLocaleDateString("sw-TZ",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="👦" label="Wanafunzi" value={stats.wanafunzi} color="#60a5fa" loading={loading}/>
        <StatCard icon="👨‍🏫" label="Walimu" value={stats.walimu} color="#34d399" loading={loading}/>
        <StatCard icon="⏳" label="Malipo Yanayosubiri" value={stats.pending} color="#f0b429" loading={loading}/>
        <StatCard icon="💵" label="Mapato Leo" value={`Tsh ${stats.mapato.toLocaleString()}`} color="#a78bfa" loading={loading} sub="Yaliyothibitishwa"/>
      </div>

      {/* Pending payments */}
      <div className="rounded-2xl overflow-hidden"
        style={{background:"#071828",border:"1px solid rgba(240,180,41,0.1)"}}>
        <div className="flex items-center justify-between px-6 py-4"
          style={{borderBottom:"1px solid rgba(240,180,41,0.08)"}}>
          <h3 className="font-display font-bold text-white text-lg">⏳ Malipo Yanayosubiri</h3>
          {stats.pending > 0 && (
            <span className="badge-yellow text-xs font-bold px-3 py-1 rounded-full">
              {stats.pending} pending
            </span>
          )}
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[1,2,3].map(i=><div key={i} className="h-16 rounded-xl shimmer"/>)}
          </div>
        ) : malipo.length === 0 ? (
          <Empty icon="✅" title="Hakuna malipo yanayosubiri" sub="Malipo yote yameshughulikiwa"/>
        ) : (
          <div className="divide-y" style={{borderColor:"rgba(240,180,41,0.06)"}}>
            {malipo.map(m => (
              <div key={m.id} className="flex items-center gap-4 px-6 py-4 transition-colors"
                onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background="rgba(240,180,41,0.03)"}
                onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background="transparent"}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-black text-sm"
                  style={{background:"rgba(240,180,41,0.1)",color:"#f0b429"}}>
                  {m.mwanafunzi?.jina_la_kwanza?.[0]||"?"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">
                    {m.mwanafunzi?.jina_la_kwanza} {m.mwanafunzi?.jina_la_ukoo}
                  </p>
                  <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.4)"}}>
                    {m.mwanafunzi?.darasa?.jina_kamili} • Muhula {m.muhula} {m.mwaka_wa_masomo}
                  </p>
                </div>
                <div className="text-right mr-4">
                  <p className="font-display font-bold text-sm" style={{color:"#34d399"}}>
                    Tsh {m.kiasi_kilicholipwa?.toLocaleString()}
                  </p>
                  <p className="text-xs" style={{color:"rgba(226,234,245,0.4)"}}>{m.njia_malipo||"Benki"}</p>
                </div>
                <button onClick={()=>thibitisha(m.id)} disabled={confirming===m.id}
                  className="btn-primary flex-shrink-0 text-xs px-4 py-2" style={{padding:"8px 16px"}}>
                  {confirming===m.id ? "⏳..." : "✅ Thibitisha"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
