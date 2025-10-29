import { Calendar, Clock, Video } from 'lucide-react'

interface TelemedicineProps { onBack: () => void }

export default function Telemedicine({ onBack }: TelemedicineProps) {
  return (
    <div className="screen bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4 flex flex-col h-full">
        <div className="flex flex-col flex-grow items-center justify-center text-center space-y-6">
          <header className="absolute top-4 left-4">
            <button className="p-2" onClick={onBack}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
            </button>
          </header>
          <div className="bg-ciano-vibrante/20 p-6 rounded-full">
            <Video className="text-ciano-vibrante w-12 h-12" />
          </div>
          <h1 className="text-2xl font-bold">Teleconsulta Agendada</h1>
          <div className="bg-fundo-secundario p-4 rounded-lg text-sm w-full max-w-xs">
            <p className="font-semibold">Dr. Carlos Andrade</p>
            <p className="text-xs text-texto-secundario">Cardiologia</p>
            <div className="flex items-center justify-center space-x-2 mt-2 text-xs text-texto-secundario">
              <Calendar className="w-3 h-3" /><span>Hoje</span>
              <Clock className="w-3 h-3 ml-2" /><span>16:00</span>
            </div>
          </div>
          <p className="text-texto-secundario animate-pulse">A aguardar o médico...</p>
          <button className="w-full max-w-xs flex justify-center rounded-md bg-ciano-vibrante px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-azul-suave">Entrar na Consulta</button>
        </div>
      </div>
    </div>
  )
}


