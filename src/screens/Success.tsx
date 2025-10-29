import { CalendarPlus, CheckCircle } from 'lucide-react'

interface SuccessProps {
  professionalName: string
  dateTime: string
  onBackHome: () => void
}

export default function Success({ professionalName, dateTime, onBackHome }: SuccessProps) {
  return (
    <div className="screen bg-fundo-principal h-full w-full">
      <div className="p-4 flex flex-col items-center justify-center text-center space-y-6 flex-grow">
        <div className="bg-ciano-vibrante/20 p-6 rounded-full">
          <CheckCircle className="text-ciano-vibrante w-16 h-16" />
        </div>
        <h1 className="text-2xl font-bold">Agendamento Confirmado!</h1>
        <p className="text-texto-secundario">A sua consulta com <strong className="text-texto-principal">{professionalName}</strong> para <strong className="text-texto-principal">{dateTime}</strong> foi agendada com sucesso.</p>
        <div className="w-full space-y-3 pt-4">
          <button className="w-full flex items-center justify-center gap-2 rounded-md bg-campo px-3 py-3 text-sm font-semibold hover:bg-gray-600">
            <CalendarPlus className="w-4 h-4" />
            Adicionar ao Calendário
          </button>
          <button className="w-full flex justify-center rounded-md bg-ciano-vibrante px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-azul-suave" onClick={onBackHome}>Voltar ao Início</button>
        </div>
      </div>
    </div>
  )
}


