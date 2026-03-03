import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"
import type { Mwanafunzi } from "../types"
import Empty from "../components/common/Empty"

const HALI_ADA = {
  imelipwa:    { label:"✅ Imelipwa",    cls:"badge-green" },
  sehemu:      { label:"⚠️ Sehemu",      cls:"badge-yellow" },
  haijalipiwa: { label:"❌ Haijalipiwa", cls:"badge-red" },
}

export default function WanafunziPage() {
  const [list, setList] = useState<Mwanafunzi[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [darasa, setDarasa] = useState("")
  const [madarasa, setMadarasa] = useState<any[]>([])
  const [selected, setSelected] = useState<Mwanafunzi|null>(null)
  const [total, setTotal] = useState(0)

  useEffect(() => { fetchMadarasa() }, [])
  useEffect(() => { fetchWanafunzi() }, [search, darasa])

  async function fetchMadarasa() {
    const { data } = await supabase.from("madarasa").select("*").order("jina")
    if (data) setMadarasa(data)
  }

  async function fetchWanafunzi() {
    setLoading(true)
    let q = supabase.from("wanafunzi")
      .select("*,darasa:madarasa(jina_kamili),mzazi:watumiaji(jina_kamili,simu)", {count:"exact"})
      .eq("amehitimu",false).order("jina_la_kwanza")
    if (darasa) q = q.eq("darasa_id", darasa)
    if (search) q = q.or(`jina_la_kwanza.ilike.%${search}%,jina_la_ukoo.ilike.%${search}%,namba_usajili.ilike.%${search}%`)
    const { data, count } = await q.limit(50)
    if (data) setList(data); setTotal(count||0)
    setLoading(false)
  }

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm" style={{color:"rgba(226,234,245,0.3)"}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Tafuta kwa jina au namba ya usajili..."
            className="input-field pl-10"/>
        </div>
        <select value={darasa} onChange={e=>setDarasa(e.target.value)} className="input-field sm:w-52">
          <option value="">Madarasa Yote</option>
          {madarasa.map(d=><option key={d.id} value={d.id}>{d.jina_kamili}</option>)}
        </select>
      </div>

      {/* Count bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{color:"rgba(226,234,245,0.5)"}}>
          Wanaonyeshwa <span className="text-white font-bold">{list.length}</span> kati ya <span className="text-white font-bold">{total}</span>
        </p>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid gap-3">
          {[1,2,3,4,5].map(i=><div key={i} className="h-20 rounded-2xl shimmer"/>)}
        </div>
      ) : list.length === 0 ? (
        <Empty icon="👦" title="Hakuna mwanafunzi" sub="Badilisha filter au jongeza wanafunzi"/>
      ) : (
        <div className="grid gap-2.5">
          {list.map(w => {
            const hali = HALI_ADA[w.hali_ada]
            return (
              <div key={w.id}
                onClick={()=>setSelected(selected?.id===w.id ? null : w)}
                className="rounded-2xl p-4 cursor-pointer transition-all duration-200"
                style={{
                  background: selected?.id===w.id ? "rgba(240,180,41,0.06)" : "#071828",
                  border: selected?.id===w.id ? "1px solid rgba(240,180,41,0.25)" : "1px solid rgba(240,180,41,0.08)"
                }}>
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  {w.picha_url ? (
                    <img src={w.picha_url} className="w-12 h-12 rounded-xl object-cover flex-shrink-0"/>
                  ) : (
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-black text-lg flex-shrink-0"
                      style={{background:"rgba(96,165,250,0.15)",color:"#60a5fa"}}>
                      {w.jina_la_kwanza[0]}
                    </div>
                  )}
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm">
                      {w.jina_la_kwanza} {w.jina_la_kati} {w.jina_la_ukoo}
                    </p>
                    <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.45)"}}>
                      {w.namba_usajili} • {(w as any).darasa?.jina_kamili}
                    </p>
                  </div>
                  {/* Hali */}
                  <span className={`${hali.cls} text-xs font-bold px-3 py-1 rounded-full flex-shrink-0`}>
                    {hali.label}
                  </span>
                </div>

                {/* Expanded */}
                {selected?.id === w.id && (
                  <div className="mt-4 pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3"
                    style={{borderTop:"1px solid rgba(240,180,41,0.1)"}}>
                    {[
                      ["👨‍👩‍👧","Mzazi",(w as any).mzazi?.jina_kamili||"Hajasajiliwa"],
                      ["📞","Simu",(w as any).mzazi?.simu||"—"],
                      ["🎂","Kuzaliwa",w.tarehe_kuzaliwa||"—"],
                      ["⚧️","Jinsia",w.jinsia==="me"?"Mvulana":"Msichana"],
                      ["📅","Mwaka",w.mwaka_kusajiliwa?.toString()],
                      ["🔒","Matokeo",w.hali_matokeo==="imefunguliwa"?"Imefunguliwa":"Imefungwa"],
                    ].map(([ic,lb,vl])=>(
                      <div key={lb} className="rounded-xl p-3" style={{background:"rgba(240,180,41,0.04)"}}>
                        <p className="text-xs mb-1" style={{color:"rgba(226,234,245,0.4)"}}>{ic} {lb}</p>
                        <p className="text-white text-xs font-semibold truncate">{vl}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
