import { Bell, Calendar, CalendarPlus, Clock, HeartPulse, Video } from 'lucide-react'

interface DashboardProps {
  onGoSchedule: () => void
  onGoTelemedicine: () => void
  onGoNotifications: () => void
  onCancelAppointment?: () => void
}

export default function Dashboard({ onGoSchedule, onGoTelemedicine, onGoNotifications, onCancelAppointment }: DashboardProps) {
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-6">
        <header className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img src="https://placehold.co/40x40/06B6D4/FFFFFF?text=JP" alt="Avatar" className="w-10 h-10 rounded-full" />
            <div>
              <p className="text-texto-secundario text-xs">Bem-vindo de volta,</p>
              <h1 className="text-lg font-bold">João Pereira</h1>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="relative p-2" onClick={onGoNotifications}>
              <Bell className="text-texto-secundario w-5 h-5" />
              <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ciano-vibrante opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ciano-vibrante"></span>
              </span>
            </button>
          </div>
        </header>

        <div className="bg-fundo-secundario p-4 rounded-xl space-y-3 shadow-lg">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-base">Próxima Consulta</h2>
            <button className="text-xs text-ciano-vibrante font-semibold hover:underline" onClick={onGoSchedule}>Ver todas</button>
          </div>
          <div className="bg-campo p-3 rounded-lg flex items-center space-x-3">
            <div className="bg-ciano-vibrante/20 p-2 rounded-lg">
              <HeartPulse className="text-ciano-vibrante w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm">Dr. Carlos Andrade</p>
              <p className="text-xs text-texto-secundario">Cardiologia</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-campo p-2 rounded-lg flex items-center space-x-2">
              <Calendar className="w-3 h-3 text-texto-secundario" />
              <span>22 de out, 2025</span>
            </div>
            <div className="bg-campo p-2 rounded-lg flex items-center space-x-2">
              <Clock className="w-3 h-3 text-texto-secundario" />
              <span>14:30</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 text-center rounded-md bg-campo px-3 py-2 text-xs font-semibold hover:bg-gray-600" onClick={onGoSchedule}>Remarcar</button>
            <button className="flex-1 text-center rounded-md bg-red-500/80 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-red-600" onClick={() => {
              if (onCancelAppointment) { onCancelAppointment(); return }
              if (confirm('Deseja cancelar esta consulta?')) { /* Aqui você pode integrar com a API */ alert('Consulta cancelada.'); }
            }}>Cancelar</button>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3 text-base">Ações Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-fundo-secundario p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 hover:bg-campo transition-colors" onClick={onGoSchedule}>
              <div className="bg-ciano-vibrante/20 p-3 rounded-full">
                <CalendarPlus className="text-ciano-vibrante w-5 h-5" />
              </div>
              <p className="font-semibold text-sm">Agendar Consulta</p>
            </button>
            <button className="bg-fundo-secundario p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 hover:bg-campo transition-colors" onClick={onGoTelemedicine}>
              <div className="bg-ciano-vibrante/20 p-3 rounded-full">
                <Video className="text-ciano-vibrante w-5 h-5" />
              </div>
              <p className="font-semibold text-sm">Telemedicina</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


