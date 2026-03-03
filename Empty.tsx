interface Props { icon?:string; title:string; sub?:string }
export default function Empty({ icon="📭", title, sub }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="text-5xl mb-4">{icon}</div>
      <p className="font-display font-bold text-white text-lg">{title}</p>
      {sub && <p className="text-sm mt-2 text-center" style={{color:"rgba(226,234,245,0.4)"}}>{sub}</p>}
    </div>
  )
}
