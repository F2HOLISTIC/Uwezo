import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"
import { useAuthStore } from "../store/authStore"
import Empty from "../components/common/Empty"

const MAKOSA = ["kutotii","ugomvi","kudanganya","kuiba","kutoroka","kuharibu_mali","nyingine"]

export default function NidhamuPage() {
  const { user } = useAuthStore()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [wanafunzi, setWanafunzi] = useState([])
  const [form, setForm] = useState({ mwanafunzi_id:"", aina_kosa:"kutotii", maelezo:"" })
  const [saving, setSaving] = useState(false)

  useEffect(() => { fetchRecords(); fetchWanafunzi() }, [])

  async function fetchRecords() {
    const { data } = await supabase.from("makosa_wanafunzi")
      .select("*,mwanafunzi:wanafunzi(jina_la_kwanza,jina_la_ukoo,darasa:madarasa(jina_kamili)),mrekodiwa:watumiaji(jina_kamili)")
      .order("created_at",{ascending:false}).limit(30)
    if (data) setRecords(data)
    setLoading(false)
  }

  async function fetchWanafunzi() {
    const { data } = await supabase.from("wanafunzi").select("id,jina_la_kwanza,jina_la_ukoo").eq("amehitimu",false).order("jina_la_kwanza")
    if (data) setWanafunzi(data)
  }

  async function saveKosa() {
    if (!user || !form.mwanafunzi_id || !form.maelezo) return
    setSaving(true)
    await supabase.from("makosa_wanafunzi").insert({
      ...form, ilirekodiwa_na:user.id, kosa_namba:1,
      wito_shuleni:false, sms_ilitumwa:false,
      tarehe:new Date().toISOString().split("T")[0]
    })
    setSaving(false)
    setShowForm(false)
    setForm({mwanafunzi_id:"",aina_kosa:"kutotii",maelezo:""})
    fetchRecords()
  }

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{color:"rgba(226,234,245,0.5)"}}>Makosa <span className="text-white font-bold">{records.length}</span></p>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary" style={{padding:"8px 16px",fontSize:"0.8rem"}}>
          {showForm ? "Close" : "+ Rekodi Kosa"}
        </button>
      </div>

      {showForm && (
        <div className="rounded-2xl p-5 space-y-4" style={{background:"#071828",border:"1px solid rgba(240,180,41,0.15)"}}>
          <h3 className="font-display font-bold text-white">Rekodi Kosa Jipya</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <select value={form.mwanafunzi_id} onChange={e => setForm({...form,mwanafunzi_id:e.target.value})} className="input-field">
              <option value="">Chagua Mwanafunzi</option>
              {wanafunzi.map((w) => (
                <option key={w.id} value={w.id}>{w.jina_la_kwanza} {w.jina_la_ukoo}</option>
              ))}
            </select>
            <select value={form.aina_kosa} onChange={e => setForm({...form,aina_kosa:e.target.value})} className="input-field">
              {MAKOSA.map(k => <option key={k} value={k}>{k}</option>)}
            </select>
            <textarea placeholder="Maelezo ya kosa..." value={form.maelezo}
              onChange={e => setForm({...form,maelezo:e.target.value})}
              className="input-field sm:col-span-2 resize-none" rows={3}/>
          </div>
          <button onClick={saveKosa} disabled={saving || !form.mwanafunzi_id || !form.maelezo} className="btn-primary">
            {saving ? "Inahifadhi..." : "Hifadhi Kosa"}
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 rounded-2xl shimmer"/>)}</div>
      ) : records.length === 0 ? (
        <Empty icon="balance_scale" title="Hakuna makosa yaliyorekodiwa" sub="Makosa ya wanafunzi yataonekana hapa"/>
      ) : (
        <div className="space-y-2.5">
          {records.map((r) => (
            <div key={r.id} className="rounded-2xl p-4"
              style={{background:"#071828",border:r.wito_shuleni?"1px solid rgba(224,32,32,0.3)":"1px solid rgba(240,180,41,0.08)"}}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{background:r.wito_shuleni?"rgba(224,32,32,0.15)":"rgba(240,180,41,0.1)"}}>
                  {r.wito_shuleni ? "🔴" : "⚠️"}
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">{r.mwanafunzi?.jina_la_kwanza} {r.mwanafunzi?.jina_la_ukoo}</p>
                  <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.4)"}}>{r.mwanafunzi?.darasa?.jina_kamili} - {r.aina_kosa} - Kosa #{r.kosa_namba}</p>
                  <p className="text-sm mt-1" style={{color:"rgba(226,234,245,0.7)"}}>{r.maelezo}</p>
                  <p className="text-xs mt-1" style={{color:"rgba(226,234,245,0.3)"}}>
                    {r.mrekodiwa?.jina_kamili} - {new Date(r.tarehe).toLocaleDateString("sw-TZ")}
                    {r.wito_shuleni && " - WITO SHULENI"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
