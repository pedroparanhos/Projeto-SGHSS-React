import { CalendarDays, ClipboardList, Home, MessageSquare } from 'lucide-react'
import type { ScreenId } from '../types/navigation'

interface BottomNavProps {
  active: ScreenId
  onNavigate: (screen: ScreenId) => void
}

export default function BottomNav({ active, onNavigate }: BottomNavProps) {
  const isConsultasFlow = ['specialty','professional','datetime','confirmation','my-appointments'].includes(active)
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-fundo-secundario border-t border-campo">
      <div className="flex justify-around p-3">
        <button className={`nav-link flex flex-col items-center ${active==='dashboard'?'text-ciano-vibrante':'text-texto-secundario'}`} onClick={()=>onNavigate('dashboard')}>
          <Home />
          <span className={`text-xs ${active==='dashboard'?'font-bold':''}`}>Início</span>
        </button>
        <button className={`nav-link flex flex-col items-center ${isConsultasFlow?'text-ciano-vibrante':'text-texto-secundario'}`} onClick={()=>onNavigate('my-appointments')}>
          <CalendarDays />
          <span className={`text-xs ${isConsultasFlow?'font-bold':''}`}>Consultas</span>
        </button>
        <button className={`nav-link flex flex-col items-center ${active==='my-history'?'text-ciano-vibrante':'text-texto-secundario'}`} onClick={()=>onNavigate('my-history')}>
          <ClipboardList />
          <span className={`text-xs ${active==='my-history'?'font-bold':''}`}>Histórico</span>
        </button>
        <button className={`nav-link flex flex-col items-center ${active==='messages'?'text-ciano-vibrante':'text-texto-secundario'}`} onClick={()=>onNavigate('messages')}>
          <MessageSquare />
          <span className={`text-xs ${active==='messages'?'font-bold':''}`}>Mensagens</span>
        </button>
      </div>
    </nav>
  )
}


