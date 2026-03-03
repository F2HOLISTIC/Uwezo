import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"
import { useAuthStore } from "../store/authStore"
import Empty from "../components/common/Empty"

export default function TaarifaPage() {
  const { user } = useAuthStore()
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchForms() }, [])

  async function fetchForms() {
    let q = supabase.from("fomu_taarifa")
      .select("*,ratiba:ratiba_taarifa(jina,aina),mhusika:watumiaji(jina_kamili,role)")
      .order("created_at",{ascending:false}).limit(30)
    if (user?.role === "mwalimu" || user?.role === "patron" || user?.role === "matron") {
      q = q.eq("mhusika_id", user.id)
    }
    const { data } = await q
    if (data) setForms(data)
    setLoading(false)
  }

  async function submitForm(id) {
    await supabase.from("fomu_taarifa").update({
      hali:"imewasilishwa", imewasilishwa_at:new Date().toISOString()
    }).eq("id",id)
    fetchForms()
  }

  const haliColor = (h) => h==="imewasilishwa"?"badge-green":h==="imechelewa"?"badge-red":"badge-yellow"
  const haliLabel = (h) => h==="imewasilishwa"?"Imewasilishwa":h==="imechelewa"?"Imechelewa":"Inasubiri"

  return (
    <div className="space-y-5 animate-fade-up">
      <p className="text-sm" style={{color:"rgba(226,234,245,0.5)"}}>Fomu <span className="text-white font-bold">{forms.length}</span></p>

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 rounded-2xl shimmer"/>)}</div>
      ) : forms.length === 0 ? (
        <Empty icon="📋" title="Hakuna taarifa" sub="Taarifa za wiki zitaonekana hapa kila Jumatatu"/>
      ) : (
        <div className="space-y-2.5">
          {forms.map((f) => (
            <div key={f.id} className="rounded-2xl p-4" style={{background:"#071828",border:"1px solid rgba(240,180,41,0.08)"}}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{background:"rgba(240,180,41,0.1)"}}>
                  {f.ratiba?.aina === "afya" ? "🏥" : f.ratiba?.aina === "michezo" ? "⚽" : "📋"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-white font-semibold text-sm">{f.ratiba?.jina}</p>
                    <span className={"text-xs font-bold px-2 py-0.5 rounded-full " + haliColor(f.hali)}>
                      {haliLabel(f.hali)}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.4)"}}>
                    Wiki {f.wiki_namba} - {f.mwaka} - {f.mhusika?.jina_kamili}
                  </p>
                  <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.3)"}}>
                    Mwisho: {new Date(f.siku_ya_mwisho).toLocaleDateString("sw-TZ")}
                  </p>
                </div>
                {f.hali === "inasubiri" && (user?.id === f.mhusika_id || user?.role === "mmiliki") && (
                  <button onClick={() => submitForm(f.id)} className="btn-ghost flex-shrink-0" style={{padding:"6px 12px",fontSize:"0.75rem"}}>
                    Wasilisha
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
