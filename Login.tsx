import { useState } from "react"
import { useAuthStore } from "../store/authStore"

export default function Login() {
  const { signIn } = useAuthStore()
  const [email, setEmail] = useState("")
  const [pw, setPw] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPw, setShowPw] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError("")
    const { error } = await signIn(email, pw)
    if (error) setError(error)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex" style={{background:"#04111f"}}>
      {/* Left panel - branding */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12 relative overflow-hidden"
        style={{background:"linear-gradient(160deg,#0b2138 0%,#071828 60%,#04111f 100%)"}}>
        {/* decorative circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20"
          style={{background:"radial-gradient(circle,#f0b429,transparent 70%)"}}/>
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10"
          style={{background:"radial-gradient(circle,#e02020,transparent 70%)"}}/>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black"
              style={{background:"linear-gradient(135deg,#e02020,#ff4444)",boxShadow:"0 8px 32px rgba(224,32,32,0.4)"}}>
              🏫
            </div>
            <div>
              <p className="font-display font-black text-white text-xl tracking-tight">UWEZO</p>
              <p className="text-xs tracking-widest uppercase" style={{color:"#f0b429"}}>Primary School</p>
            </div>
          </div>

          <div>
            <h1 className="font-display font-black text-white leading-tight mb-6"
              style={{fontSize:"clamp(2rem,3vw,3rem)"}}>
              Mfumo Kamili<br/>
              <span style={{background:"linear-gradient(135deg,#f0b429,#fcd34d)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                wa Shule
              </span>
            </h1>
            <p className="text-base leading-relaxed" style={{color:"rgba(226,234,245,0.6)"}}>
              Simamia wanafunzi, walimu, malipo, matokeo, afya na zaidi — yote mahali pamoja.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[["27","Majedwali"],["8","Roles"],["22+","Vipengele"]].map(([n,l]) => (
            <div key={l} className="rounded-xl p-4 text-center glass">
              <p className="font-display font-black text-2xl" style={{color:"#f0b429"}}>{n}</p>
              <p className="text-xs mt-1" style={{color:"rgba(226,234,245,0.5)"}}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
              style={{background:"linear-gradient(135deg,#e02020,#ff4444)"}}>🏫</div>
            <div>
              <p className="font-display font-black text-white">UWEZO</p>
              <p className="text-xs" style={{color:"#f0b429"}}>Primary School</p>
            </div>
          </div>

          <h2 className="font-display font-black text-white text-3xl mb-2">Karibu! 👋</h2>
          <p className="text-sm mb-8" style={{color:"rgba(226,234,245,0.5)"}}>Ingiza taarifa zako kuingia mfumoni</p>

          {error && (
            <div className="rounded-xl p-4 mb-6 flex items-center gap-3"
              style={{background:"rgba(224,32,32,0.1)",border:"1px solid rgba(224,32,32,0.3)"}}>
              <span>⚠️</span>
              <p className="text-sm" style={{color:"#f87171"}}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{color:"rgba(226,234,245,0.7)"}}>
                Barua Pepe
              </label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
                required placeholder="jina@uwezo.ac.tz" className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{color:"rgba(226,234,245,0.7)"}}>
                Nywila
              </label>
              <div className="relative">
                <input type={showPw?"text":"password"} value={pw} onChange={e=>setPw(e.target.value)}
                  required placeholder="••••••••" className="input-field pr-12" />
                <button type="button" onClick={()=>setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm"
                  style={{color:"rgba(226,234,245,0.4)"}}>
                  {showPw?"🙈":"👁️"}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2"
              style={{padding:"14px"}}>
              {loading ? "⏳ Inaingia..." : "Ingia Mfumoni →"}
            </button>
          </form>

          <p className="text-center text-xs mt-8" style={{color:"rgba(226,234,245,0.25)"}}>
            © {new Date().getFullYear()} UWEZO PRIMARY SCHOOL
          </p>
        </div>
      </div>
    </div>
  )
}
