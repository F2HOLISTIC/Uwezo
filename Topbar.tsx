import { useState } from "react"
import { useNotifications } from "../../hooks/useNotifications"

export default function Topbar({ title }: { title: string }) {
  const { notifs, markRead, markAllRead, count } = useNotifications()
  const [open, setOpen] = useState(false)

  return (
    <header className="flex items-center justify-between px-6 py-4 flex-shrink-0"
      style={{background:"#071828",borderBottom:"1px solid rgba(240,180,41,0.08)"}}>
      <h1 className="font-display font-black text-white text-xl">{title}</h1>

      <div className="flex items-center gap-3">
        {/* Bell */}
        <div className="relative">
          <button onClick={()=>setOpen(!open)}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all glass"
            style={{border:`1px solid ${count>0?"rgba(240,180,41,0.3)":"rgba(240,180,41,0.1)"}`}}>
            <span className="text-lg">🔔</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-black"
                style={{background:"#e02020",color:"white",fontSize:"0.6rem"}}>
                {count > 9 ? "9+" : count}
              </span>
            )}
          </button>

          {open && (
            <div className="absolute right-0 top-12 rounded-2xl shadow-2xl z-50 overflow-hidden"
              style={{width:320,background:"#071828",border:"1px solid rgba(240,180,41,0.15)"}}>
              <div className="flex items-center justify-between px-4 py-3"
                style={{borderBottom:"1px solid rgba(240,180,41,0.08)"}}>
                <p className="font-display font-bold text-white text-sm">Arifa {count>0&&`(${count})`}</p>
                {count > 0 && (
                  <button onClick={markAllRead} className="text-xs" style={{color:"#f0b429"}}>
                    Soma zote ✓
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifs.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-2xl mb-2">✅</p>
                    <p className="text-sm" style={{color:"rgba(226,234,245,0.4)"}}>Hakuna arifa mpya</p>
                  </div>
                ) : notifs.map(n => (
                  <div key={n.id} className="px-4 py-3 flex items-start gap-3 transition-colors"
                    style={{borderBottom:"1px solid rgba(240,180,41,0.06)"}}
                    onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background="rgba(240,180,41,0.04)"}
                    onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background="transparent"}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm"
                      style={{background:"rgba(240,180,41,0.1)"}}>
                      {n.aina==="malipo"?"💰":n.aina==="nidhamu"?"⚖️":n.aina==="afya"?"🏥":"📋"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-semibold">{n.kichwa}</p>
                      <p className="text-xs mt-0.5 line-clamp-2" style={{color:"rgba(226,234,245,0.5)"}}>{n.ujumbe}</p>
                    </div>
                    <button onClick={()=>markRead(n.id)} className="text-xs flex-shrink-0 mt-0.5" style={{color:"rgba(240,180,41,0.5)"}}>✓</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Date */}
        <div className="hidden sm:block text-right">
          <p className="text-xs font-medium text-white">{new Date().toLocaleDateString("sw-TZ",{weekday:"long"})}</p>
          <p className="text-xs" style={{color:"rgba(226,234,245,0.4)"}}>{new Date().toLocaleDateString("sw-TZ",{day:"numeric",month:"long",year:"numeric"})}</p>
        </div>
      </div>
    </header>
  )
}
