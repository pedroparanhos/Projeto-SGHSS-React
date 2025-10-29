import { Calendar, Clock } from 'lucide-react'

interface MyAppointmentsProps { onBack: () => void }

export default function MyAppointments({ onBack }: MyAppointmentsProps) {
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Minhas Consultas</h1>
        </header>

        <div className="flex border-b border-campo mb-4">
          <button className="tab-button flex-1 py-3 text-sm active">Próximas</button>
          <button className="tab-button flex-1 py-3 text-sm">Passadas</button>
        </div>

        <div className="space-y-3">
          <div className="bg-fundo-secundario p-4 rounded-xl space-y-3 shadow-lg">
            <div className="flex items-start space-x-3">
              <img src="https://placehold.co/40x40/7DD3FC/FFFFFF?text=CA" alt="Foto" className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <p className="font-semibold text-sm">Dr. Carlos Andrade</p>
                <p className="text-xs text-texto-secundario">Cardiologia</p>
                <div className="flex items-center space-x-2 mt-1 text-xs text-texto-secundario">
                  <Calendar className="w-3 h-3" /><span>22 de out, 2025</span>
                  <Clock className="w-3 h-3 ml-2" /><span>14:30</span>
                </div>
              </div>
            </div>
            <div className="border-t border-campo pt-3 flex gap-3">
              <button className="flex-1 text-center rounded-md bg-campo px-3 py-2 text-xs font-semibold hover:bg-gray-600">Remarcar</button>
              <button className="flex-1 text-center rounded-md bg-red-500/80 px-3 py-2 text-xs font-semibold text-white hover:bg-red-600">Cancelar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


