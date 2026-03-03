import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"
import { useAuthStore } from "../store/authStore"
import Empty from "../components/common/Empty"

const HALI = {
  imethibitishwa: { label:"✅ Imethibitishwa", cls:"badge-green" },
  inasubiri:      { label:"⏳ Inasubiri",      cls:"badge-yellow" },
  ilikataliwa:    { label:"❌ Ilikataliwa",    cls:"badge-red" },
}

export default function MalipoPage() {
  const { user } = useAuthStore()
  const [list, setList] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<"yote"|"inasubiri"|"imethibitishwa">("yote")
  const [confirming, setConfirming] = useState<string|null>(null)

  useEffect(() => { fetch() }, [filter])

  async function fetch() {
    setLoading(true)
    let q = supabase.from("malipo")
      .select("*,mwanafunzi:wanafunzi(jina_la_kwanza,jina_la_ukoo,darasa:madarasa(jina_kamili))")
      .order("created_at",{ascending:false}).limit(40)
    if (filter !== "yote") q = q.eq("hali", filter)
    const { data } = await q
    if (data) setList(data)
    setLoading(false)
  }

  async function thibitisha(id: string) {
    if (!user) return
    setConfirming(id)
    await supabase.from("malipo").update({
      hali:"imethibitishwa", imethibitishwa_na:user.id,
      tarehe_kuthibitisha:new Date().toISOString()
    }).eq("id",id)
    setConfirming(null)
    fetch()
  }

  const canConfirm = user?.role==="mmiliki"||user?.role==="fedha"

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {(["yote","inasubiri","imethibitishwa"] as const).map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150"
            style={filter===f ? {
              background:"linear-gradient(135deg,rgba(240,180,41,0.15),rgba(240,180,41,0.05))",
              border:"1px solid rgba(240,180,41,0.3)",color:"#f0b429"
            } : {
              background:"#071828",border:"1px solid rgba(240,180,41,0.08)",color:"rgba(226,234,245,0.5)"
            }}>
            {f==="yote"?"📋 Yote":f==="inasubiri"?"⏳ Yanayosubiri":"✅ Zilizothibitishwa"}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">{[1,2,3,4].map(i=><div key={i} className="h-24 rounded-2xl shimmer"/>)}</div>
      ) : list.length===0 ? (
        <Empty icon="💰" title="Hakuna malipo" sub="Malipo yataonekana hapa"/>
      ) : (
        <div className="space-y-2.5">
          {list.map(m=>{
            const hali = HALI[m.hali as keyof typeof HALI] || HALI.inasubiri
            return (
              <div key={m.id} className="rounded-2xl p-4"
                style={{background:"#071828",border:"1px solid rgba(240,180,41,0.08)"}}>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-black text-sm flex-shrink-0"
                    style={{background:"rgba(52,211,153,0.12)",color:"#34d399"}}>
                    {m.mwanafunzi?.jina_la_kwanza?.[0]||"?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-white font-semibold text-sm">
                        {m.mwanafunzi?.jina_la_kwanza} {m.mwanafunzi?.jina_la_ukoo}
                      </p>
                      <span className={`${hali.cls} text-xs font-bold px-2 py-0.5 rounded-full`}>{hali.label}</span>
                    </div>
                    <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.4)"}}>
                      {m.mwanafunzi?.darasa?.jina_kamili} • Muhula {m.muhula} {m.mwaka_wa_masomo} • {m.namba_malipo}
                    </p>
                    {m.njia_malipo && (
                      <p className="text-xs mt-0.5" style={{color:"rgba(240,180,41,0.6)"}}>
                        💳 {m.njia_malipo} {m.namba_muamala&&`· ${m.namba_muamala}`}
                      </p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-display font-black text-base" style={{color:"#34d399"}}>
                      Tsh {m.kiasi_kilicholipwa?.toLocaleString()}
                    </p>
                    <p className="text-xs" style={{color:"rgba(226,234,245,0.35)"}}>
                      / {m.kiasi_kinachohitajika?.toLocaleString()} inayohitajika
                    </p>
                  </div>
                  {canConfirm && m.hali==="inasubiri" && (
                    <button onClick={()=>thibitisha(m.id)} disabled={confirming===m.id}
                      className="btn-primary flex-shrink-0 ml-2" style={{padding:"8px 14px",fontSize:"0.75rem"}}>
                      {confirming===m.id?"⏳...":"✅ Thibitisha"}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
