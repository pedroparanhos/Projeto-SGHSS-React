import { ChevronRight } from 'lucide-react'

interface ProfessionalProps {
  specialty: string
  onBack: () => void
  onSelect: (name: string, img: string) => void
}

export default function Professional({ specialty, onBack, onSelect }: ProfessionalProps) {
  const professionals = [
    { name:'Dr. Carlos Andrade', img:'https://placehold.co/48x48/7DD3FC/FFFFFF?text=CA', next:'Hoje, 16:00' },
    { name:'Dra. Ana Sousa', img:'https://placehold.co/48x48/FBCFE8/FFFFFF?text=AS', next:'Amanhã, 09:30' },
  ]
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Escolha o Profissional</h1>
        </header>
        <h2 className="text-lg font-semibold">{specialty}</h2>
        <div className="space-y-3">
          {professionals.map(p => (
            <button key={p.name} className="w-full bg-fundo-secundario p-4 rounded-xl flex items-center space-x-4 hover:bg-campo transition-colors" onClick={()=>onSelect(p.name, p.img)}>
              <img src={p.img} alt={p.name} className="w-12 h-12 rounded-full" />
              <div className="flex-1 text-left">
                <p className="font-bold">{p.name}</p>
                <p className="text-sm text-texto-secundario">Próximo horário: {p.next}</p>
              </div>
              <ChevronRight className="text-texto-secundario" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}


