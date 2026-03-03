interface Props {
  icon: string; label: string; value: string|number
  color?: string; sub?: string; loading?: boolean
}
export default function StatCard({ icon, label, value, color="#f0b429", sub, loading }: Props) {
  return (
    <div className="rounded-2xl p-5 relative overflow-hidden"
      style={{background:"#071828",border:"1px solid rgba(240,180,41,0.1)"}}>
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-8 translate-x-8"
        style={{background:`${color}0a`}}/>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
        style={{background:`${color}18`}}>
        {icon}
      </div>
      {loading ? (
        <div className="h-8 w-20 rounded-lg shimmer mb-1"/>
      ) : (
        <p className="font-display font-black text-2xl" style={{color}}>{value}</p>
      )}
      <p className="text-sm mt-1 font-medium" style={{color:"rgba(226,234,245,0.6)"}}>{label}</p>
      {sub && <p className="text-xs mt-0.5" style={{color:"rgba(226,234,245,0.35)"}}>{sub}</p>}
    </div>
  )
}
