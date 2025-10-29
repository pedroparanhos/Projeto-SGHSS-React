import { CalendarCheck } from 'lucide-react'

interface NotificationsProps { onBack: () => void }

export default function Notifications({ onBack }: NotificationsProps) {
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Notificações</h1>
        </header>
        <div className="space-y-3">
          <div className="bg-fundo-secundario p-4 rounded-xl flex items-start space-x-3 shadow-lg cursor-pointer hover:bg-campo">
            <div className="bg-ciano-vibrante/20 p-2 rounded-lg mt-1">
              <CalendarCheck className="text-ciano-vibrante w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Confirmação de Consulta</p>
              <p className="text-xs text-texto-secundario mt-1">Sua consulta com Dr. Carlos Andrade foi confirmada para 22 de out às 14:30.</p>
              <p className="text-xs text-texto-secundario mt-2">Há 5 minutos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


