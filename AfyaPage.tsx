import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"
import { useAuthStore } from "../store/authStore"
import Empty from "../components/common/Empty"

const AINA_ICONS: Record<string,string> = {
  ugonjwa:"🤒", jeraha:"🩹", chanjo:"💉", uchunguzi:"🔬", dawa:"💊", dharura:"🚨"
}

export default function AfyaPage() {
  const { user } = useAuthStore()
  const [records, setRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [wanafunzi, setWanafunzi] = useState<any[]>([])
  const [form, setForm] = useState({ mwanafunzi_id:"",aina:"ugonjwa",maelezo:"",ni_dharura:false,uzito_kg:"",urefu_cm:"",joto_celsius:"",dawa_iliyotolewa:"" })
  const [saving, setSaving] = useState(false)

  const canWrite = user?.role==="patron"||user?.role==="matron"||user?.role==="mkurugenzi"||user?.role==="mmiliki"

  useEffect(() => { fetchRecords(); if(canWrite) fetchWanafunzi() }, [])

  async function fetchRecords() {
    const { data } = await supabase.from("taarifa_afya")
      .select("*,mwanafunzi:wanafunzi(jina_la_kwanza,jina_la_ukoo,darasa:madarasa(jina_kamili)),mrekodiwa:watumiaji(jina_kamili)")
      .order("created_at",{ascending:false}).limit(30)
    if (data) setRecords(data)
    setLoading(false)
  }

  async function fetchWanafunzi() {
    const { data } = await supabase.from("wanafunzi").select("id,jina_la_kwanza,jina_la_ukoo").eq("amehitimu",false).order("jina_la_kwanza")
    if (data) setWanafunzi(data)
  }

  async function saveRecord() {
    if (!user||!form.mwanafunzi_id||!form.maelezo) return
    setSaving(true)
    await supabase.from("taarifa_afya").insert({
      ...form, ilirekodiwa_na:user.id,
      uzito_kg: form.uzito_kg?parseFloat(form.uzito_kg):null,
      urefu_cm: form.urefu_cm?parseFloat(form.urefu_cm):null,
      joto_celsius: form.joto_celsius?parseFloat(form.joto_celsius):null,
    })
    setSaving(false)
    setShowForm(false)
    setForm({mwanafunzi_id:"",aina:"ugonjwa",maelezo:"",ni_dharura:false,uzito_kg:"",urefu_cm:"",joto_celsius:"",dawa_iliyotolewa:""})
    fetchRecords()
  }

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{color:"rgba(226,234,245,0.5)"}}>Taarifa <span className="text-white font-bold">{records.length}</span></p>
        {canWrite && (
          <button onClick={()=>setShowForm(!showForm)} className="btn-primary" style={{padding:"8px 16px",fontSize:"0.8rem"}}>
            {showForm?"✕ Funga":"+ Taarifa Mpya"}
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <div className="rounded-2xl p-5 space-y-4" style={{background:"#071828",border:"1px solid rgba(240,180,41,0.15)"}}>
          <h3 className="font-display font-bold text-white">📝 Taarifa ya Afya Mpya</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select value={form.mwanafunzi_id} onChange={e=>setForm({...form,mwanafunzi_id:e.target.value})} className="input-field">
              <option value="">Chagua Mwanafunzi...</option>
              {wanafunzi.map(w=><option key={w.id} value={w.id}>{w.jina_la_kwanza} {w.jina_la_ukoo}</option>)}
            </select>
            <select value={form.aina} onChange={e=>setForm({...form,aina:e.target.value})} className="input-field">
              {["ugonjwa","jeraha","chanjo","uchunguzi","dawa","dharura"].map(a=><option key={a} value={a}>{AINA_ICONS[a]} {a}</option>)}
            </select>
            <input placeholder="Uzito (kg)" value={form.uzito_kg} onChange={e=>setForm({...form,uzito_kg:e.target.value})} className="input-field" type="number"/>
            <input placeholder="Joto (°C)" value={form.joto_celsius} onChange={e=>setForm({...form,joto_celsius:e.target.value})} className="input-field" type="number"/>
            <textarea placeholder="Maelezo kamili..." value={form.maelezo} onChange={e=>setForm({...form,maelezo:e.target.value})}
              className="input-field sm:col-span-2 resize-none" rows={3}/>
            <input placeholder="Dawa iliyotolewa (kama ipo)" value={form.dawa_iliyotolewa} onChange={e=>setForm({...form,dawa_iliyotolewa:e.target.value})} className="input-field"/>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.ni_dharura} onChange={e=>setForm({...form,ni_dharura:e.target.checked})} className="w-4 h-4"/>
              <span className="text-sm font-semibold" style={{color:"#f87171"}}>🚨 Hali ya Dharura (SMS ya haraka kwa mzazi)</span>
            </label>
          </div>
          <button onClick={saveRecord} disabled={saving||!form.mwanafunzi_id||!form.maelezo} className="btn-primary">
            {saving?"⏳ Inahifadhi...":"💾 Hifadhi Taarifa"}
          </button>
        </div>
      )}

      {/* Records */}
      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i=><div key={i} className="h-20 rounded-2xl shimmer"/>)}</div>
      ) : records.length===0 ? (
        <Empty icon="🏥" title="Hakuna taarifa za afya" sub="Taarifa za afya za wanafunzi zitaonekana hapa"/>
      ) : (
        <div className="space-y-2.5">
          {records.map(r=>(
            <div key={r.id} className="rounded-2xl p-4" style={{background:"#071828",border:`1px solid ${r.ni_dharura?"rgba(224,32,32,0.3)":"rgba(240,180,41,0.08)"}`}}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{background:r.ni_dharura?"rgba(224,32,32,0.15)":"rgba(16,185,129,0.12)"}}>
                  {AINA_ICONS[r.aina]||"🏥"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-white font-semibold text-sm">{r.mwanafunzi?.jina_la_kwanza} {r.mwanafunzi?.jina_la_ukoo}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${r.ni_dharura?"badge-red":"badge-green"}`}>
                      {r.ni_dharura?"🚨 DHARURA":r.aina}
                    </span>
                  </div>
                  <p className="text-sm mt-1" style={{color:"rgba(226,234,245,0.7)"}}>{r.maelezo}</p>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    {r.uzito_kg&&<span className="text-xs badge-blue px-2 py-0.5 rounded-full">⚖️ {r.uzito_kg}kg</span>}
                    {r.joto_celsius&&<span className="text-xs badge-yellow px-2 py-0.5 rounded-full">🌡️ {r.joto_celsius}°C</span>}
                    {r.dawa_iliyotolewa&&<span className="text-xs badge-green px-2 py-0.5 rounded-full">💊 {r.dawa_iliyotolewa}</span>}
                    <span className="text-xs" style={{color:"rgba(226,234,245,0.3)"}}>
                      {r.mrekodiwa?.jina_kamili} • {new Date(r.created_at).toLocaleDateString("sw-TZ")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
