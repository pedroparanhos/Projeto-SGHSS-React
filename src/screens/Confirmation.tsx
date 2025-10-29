interface ConfirmationProps {
  professional: { name: string; img: string }
  specialty: string
  date: string
  time: string
  onBack: () => void
  onConfirm: () => void
}

export default function Confirmation({ professional, specialty, date, time, onBack, onConfirm }: ConfirmationProps) {
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Confirmar Agendamento</h1>
        </header>
        <div className="bg-fundo-secundario p-4 rounded-xl space-y-3">
          <h2 className="text-lg font-semibold mb-2">Revise os detalhes da sua consulta:</h2>
          <div className="bg-campo p-3 rounded-lg flex items-center space-x-3">
            <img src={professional.img} alt="Profissional" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold text-sm">{professional.name}</p>
              <p className="text-xs text-texto-secundario">{specialty}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-campo p-3 rounded-lg">
              <p className="text-xs text-texto-secundario mb-1">Data</p>
              <p className="font-semibold">{date}</p>
            </div>
            <div className="bg-campo p-3 rounded-lg">
              <p className="text-xs text-texto-secundario mb-1">Hora</p>
              <p className="font-semibold">{time}</p>
            </div>
          </div>
          <div className="bg-campo p-3 rounded-lg">
            <p className="text-xs text-texto-secundario mb-1">Localização</p>
            <p className="font-semibold">Clínica Vida Mais - Unidade Centro</p>
            <p className="text-xs text-texto-secundario">Rua das Flores, 123 - Sala 4</p>
          </div>
        </div>
        <button className="w-full flex justify-center rounded-md bg-ciano-vibrante px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-azul-suave mt-6" onClick={onConfirm}>Confirmar Agendamento</button>
      </div>
    </div>
  )
}


