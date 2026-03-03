import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

interface Props {
  title: string; children: React.ReactNode
  currentPath: string; onNavigate: (p:string)=>void
}

export default function Layout({ title, children, currentPath, onNavigate }: Props) {
  return (
    <div className="flex h-screen overflow-hidden" style={{background:"#04111f"}}>
      <Sidebar currentPath={currentPath} onNavigate={onNavigate}/>
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={title}/>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
