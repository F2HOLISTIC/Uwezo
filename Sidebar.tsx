import { useState } from "react"
import { useAuthStore } from "../../store/authStore"
import type { UserRole } from "../../types"

const NAV = [
  { icon:"🏠", label:"Dashibodi",  path:"/dashboard",  roles:["mmiliki","mkurugenzi","mwalimu","patron","matron","fedha","mzazi","mwanafunzi"] },
  { icon:"👦", label:"Wanafunzi", path:"/wanafunzi",  roles:["mmiliki","mkurugenzi","mwalimu","patron","matron","fedha"] },
  { icon:"💰", label:"Malipo",    path:"/malipo",     roles:["mmiliki","mkurugenzi","fedha","mzazi"] },
  { icon:"📊", label:"Matokeo",   path:"/matokeo",    roles:["mmiliki","mkurugenzi","mwalimu","mzazi","mwanafunzi"] },
  { icon:"🏥", label:"Afya",      path:"/afya",       roles:["mmiliki","mkurugenzi","patron","matron","mzazi"] },
  { icon:"⚖️", label:"Nidhamu",   path:"/nidhamu",    roles:["mmiliki","mkurugenzi","mwalimu"] },
  { icon:"📋", label:"Taarifa",   path:"/taarifa",    roles:["mmiliki","mkurugenzi","mwalimu","patron","matron"] },
  { icon:"🏆", label:"Vyeti",     path:"/vyeti",      roles:["mmiliki","mkurugenzi","fedha","mzazi","mwanafunzi"] },
  { icon:"📢", label:"Matangazo", path:"/matangazo",  roles:["mmiliki","mkurugenzi","mwalimu","mzazi","mwanafunzi"] },
  { icon:"⚙️", label:"Mipangilio",path:"/mipangilio", roles:["mmiliki"] },
]

const ROLE_INFO: Record<UserRole,{label:string,color:string}> = {
  mmiliki:     { label:"Mmiliki wa Shule",    color:"#f0b429" },
  mkurugenzi:  { label:"Mkurugenzi",          color:"#f87171" },
  mwalimu:     { label:"Mwalimu",             color:"#34d399" },
  patron:      { label:"Patron",              color:"#a78bfa" },
  matron:      { label:"Matron",              color:"#f9a8d4" },
  fedha:       { label:"Mtunza Fedha",        color:"#34d399" },
  mzazi:       { label:"Mzazi / Mlezi",       color:"#fb923c" },
  mwanafunzi:  { label:"Mwanafunzi",          color:"#60a5fa" },
}

interface Props { currentPath: string; onNavigate: (p:string)=>void }

export default function Sidebar({ currentPath, onNavigate }: Props) {
  const { user, signOut } = useAuthStore()
  const [open, setOpen] = useState(false)
  if (!user) return null

  const items = NAV.filter(i => i.roles.includes(user.role))
  const ri = ROLE_INFO[user.role]

  return (
    <>
      {/* Mobile hamburger */}
      <button onClick={()=>setOpen(!open)}
        className="fixed top-4 left-4 z-50 md:hidden w-10 h-10 rounded-xl flex items-center justify-center glass"
        style={{border:"1px solid rgba(240,180,41,0.2)"}}>
        <span className="text-lg">{open?"✕":"☰"}</span>
      </button>

      {/* Backdrop */}
      {open && <div className="fixed inset-0 z-30 md:hidden" style={{background:"rgba(4,17,31,0.8)"}} onClick={()=>setOpen(false)}/>}

      {/* Sidebar panel */}
      <aside className={`
        fixed top-0 left-0 h-full z-40 flex flex-col
        transition-transform duration-300 md:translate-x-0 md:static md:flex
        ${open ? "translate-x-0" : "-translate-x-full"}
      `} style={{width:240,background:"#071828",borderRight:"1px solid rgba(240,180,41,0.08)"}}>

        {/* Logo */}
        <div className="p-5 pb-4" style={{borderBottom:"1px solid rgba(240,180,41,0.08)"}}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{background:"linear-gradient(135deg,#e02020,#ff5555)",boxShadow:"0 4px 16px rgba(224,32,32,0.3)"}}>
              🏫
            </div>
            <div>
              <p className="font-display font-black text-white text-sm tracking-tight">UWEZO</p>
              <p className="text-xs" style={{color:"#f0b429",letterSpacing:"0.05em"}}>PRIMARY SCHOOL</p>
            </div>
          </div>
        </div>

        {/* User card */}
        <div className="mx-3 my-3 rounded-xl p-3 flex items-center gap-3"
          style={{background:"rgba(16,42,72,0.6)",border:"1px solid rgba(240,180,41,0.1)"}}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-sm flex-shrink-0"
            style={{background:`${ri.color}22`,color:ri.color,border:`1px solid ${ri.color}44`}}>
            {user.jina_kamili[0].toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate">{user.jina_kamili}</p>
            <p className="text-xs truncate" style={{color:ri.color}}>{ri.label}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto space-y-0.5">
          {items.map(item => {
            const active = currentPath === item.path
            return (
              <button key={item.path}
                onClick={()=>{ onNavigate(item.path); setOpen(false) }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150"
                style={active ? {
                  background:"linear-gradient(135deg,rgba(240,180,41,0.15),rgba(240,180,41,0.05))",
                  border:"1px solid rgba(240,180,41,0.2)",color:"#f0b429"
                } : {
                  color:"rgba(226,234,245,0.5)",border:"1px solid transparent"
                }}>
                <span className="text-base w-5 text-center flex-shrink-0">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
                {active && <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{background:"#f0b429"}}/>}
              </button>
            )
          })}
        </nav>

        {/* Sign out */}
        <div className="p-3" style={{borderTop:"1px solid rgba(240,180,41,0.08)"}}>
          <button onClick={signOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all"
            style={{color:"rgba(248,113,113,0.7)",border:"1px solid transparent"}}
            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="rgba(224,32,32,0.1)";(e.currentTarget as HTMLElement).style.color="#f87171"}}
            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";(e.currentTarget as HTMLElement).style.color="rgba(248,113,113,0.7)"}}>
            <span className="text-base">🚪</span>
            <span className="text-sm font-medium">Toka</span>
          </button>
        </div>
      </aside>
    </>
  )
}
