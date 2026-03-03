import { useState } from "react"
import { useAuth } from "./hooks/useAuth"
import { useAuthStore } from "./store/authStore"
import Login from "./pages/Login"
import Layout from "./components/common/Layout"
import MmilikiDashboard from "./pages/mmiliki/Dashboard"
import WanafunziPage from "./pages/WanafunziPage"
import MalipoPage from "./pages/MalipoPage"
import AfyaPage from "./pages/AfyaPage"
import NidhamuPage from "./pages/NidhamuPage"
import TaarifaPage from "./pages/TaarifaPage"

const TITLES = {
  "/dashboard": "Dashibodi",
  "/wanafunzi": "Wanafunzi",
  "/malipo": "Malipo ya Ada",
  "/matokeo": "Matokeo",
  "/afya": "Afya ya Wanafunzi",
  "/nidhamu": "Nidhamu",
  "/taarifa": "Taarifa za Wiki",
  "/vyeti": "Vyeti",
  "/matangazo": "Matangazo",
  "/mipangilio": "Mipangilio",
}

export default function App() {
  const { loading } = useAuth()
  const { user } = useAuthStore()
  const [path, setPath] = useState("/dashboard")

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background:"#04111f"}}>
        <div className="text-center">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-2xl"
            style={{background:"linear-gradient(135deg,#e02020,#ff5555)"}}>
            🏫
          </div>
          <p className="font-display font-black text-white text-xl">UWEZO PRIMARY SCHOOL</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-2 h-2 rounded-full animate-bounce" style={{background:"#f0b429",animationDelay:"0ms"}}/>
            <div className="w-2 h-2 rounded-full animate-bounce" style={{background:"#f0b429",animationDelay:"150ms"}}/>
            <div className="w-2 h-2 rounded-full animate-bounce" style={{background:"#f0b429",animationDelay:"300ms"}}/>
          </div>
        </div>
      </div>
    )
  }

  if (!user) return <Login/>

  function renderPage() {
    switch (path) {
      case "/dashboard": return <MmilikiDashboard/>
      case "/wanafunzi": return <WanafunziPage/>
      case "/malipo":    return <MalipoPage/>
      case "/afya":      return <AfyaPage/>
      case "/nidhamu":   return <NidhamuPage/>
      case "/taarifa":   return <TaarifaPage/>
      default:
        return (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="text-5xl mb-4">🚧</div>
            <p className="font-display font-bold text-white text-xl">Inatengenezwa...</p>
            <p className="text-sm mt-2" style={{color:"rgba(226,234,245,0.4)"}}>Ukurasa huu utakuwa tayari hivi karibuni</p>
          </div>
        )
    }
  }

  return (
    <Layout title={TITLES[path] || "UWEZO"} currentPath={path} onNavigate={setPath}>
      {renderPage()}
    </Layout>
  )
}
