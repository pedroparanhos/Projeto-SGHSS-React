import { Activity, Baby, Bone, Eye, HeartPulse, Search, Stethoscope, UtensilsCrossed } from 'lucide-react'

interface SpecialtyProps { onBack: () => void; onSelect: (name: string) => void }

export default function Specialty({ onBack, onSelect }: SpecialtyProps) {
  const specialties = [
    { name:'Cardiologia', icon:<HeartPulse className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Dermatologia', icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ciano-vibrante w-6 h-6"><path d="M20 14v-2a4 4 0 0 0-4-4H9"/><path d="M8 6h.01"/><path d="M16 18a2 2 0 0 0 2-2"/><path d="M4 6h.01"/><path d="M2 14h.01"/><path d="M10 7h.01"/></svg> },
    { name:'Ortopedia', icon:<Bone className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Pediatria', icon:<Baby className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Fisioterapia', icon:<Activity className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Oftalmologia', icon:<Eye className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Clínica Geral', icon:<Stethoscope className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Nutrição', icon:<UtensilsCrossed className="text-ciano-vibrante w-6 h-6" /> },
    { name:'Psicologia', icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ciano-vibrante w-6 h-6"><path d="M12 3a6 6 0 0 0-6 6v4a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5V9a6 6 0 0 0-6-6"/></svg> },
  ]
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Agendar Consulta</h1>
        </header>
        <div className="relative">
          <input type="text" placeholder="Qual especialidade procura?" className="block w-full rounded-md border-0 bg-campo p-3 pl-10 placeholder:text-texto-secundario focus:ring-2 focus:ring-inset focus:ring-ciano-vibrante sm:text-sm" />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-texto-secundario" />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {specialties.map(s => (
            <button key={s.name} className="bg-fundo-secundario p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 hover:bg-campo transition-colors" onClick={()=>onSelect(s.name)}>
              <div className="bg-ciano-vibrante/20 p-3 rounded-full">{s.icon}</div>
              <p className="font-semibold text-sm">{s.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}


