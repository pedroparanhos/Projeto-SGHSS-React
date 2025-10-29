import { CalendarDays } from 'lucide-react'

interface DateTimeProps {
  professional: { name: string; img: string }
  specialty: string
  selectedTime: string
  onBack: () => void
  onSelectTime: (t: string) => void
  onNext: () => void
}

export default function DateTime({ professional, specialty, selectedTime, onBack, onSelectTime, onNext }: DateTimeProps) {
  const times = ['09:00','09:30','10:30','11:00','11:30']
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Escolha Data e Hora</h1>
        </header>
        <div className="flex items-center space-x-3 bg-fundo-secundario p-3 rounded-lg">
          <img src={professional.img} alt={professional.name} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-sm">{professional.name}</p>
            <p className="text-xs text-texto-secundario">{specialty}</p>
          </div>
        </div>
        <div className="bg-fundo-secundario p-4 rounded-xl">
          <p className="text-center text-texto-secundario">[Aqui entrará um componente de calendário interativo]</p>
          <div className="h-40 flex items-center justify-center">
            <CalendarDays className="w-16 h-16 text-campo" />
          </div>
        </div>
        <div>
          <h2 className="font-semibold mb-3 text-base">Horários Disponíveis</h2>
          <div className="grid grid-cols-3 gap-3">
            {times.map(t => (
              <button key={t} className={`time-slot bg-campo p-3 rounded-lg text-center text-sm font-semibold border-2 border-transparent hover:border-ciano-vibrante ${selectedTime===t? 'selected':''}`} onClick={()=>onSelectTime(t)}>{t}</button>
            ))}
            <button disabled className="time-slot bg-fundo-secundario p-3 rounded-lg text-center text-sm font-semibold text-texto-secundario cursor-not-allowed">10:00</button>
          </div>
        </div>
        {!!selectedTime && (
          <button className="w-full flex justify-center rounded-md bg-ciano-vibrante px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-azul-suave mt-6" onClick={onNext}>Avançar para Confirmação</button>
        )}
      </div>
    </div>
  )
}


