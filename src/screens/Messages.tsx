interface MessagesProps { onBack: () => void }

export default function Messages({ onBack }: MessagesProps) {
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Mensagens</h1>
        </header>

        <div className="space-y-3">
          <div className="bg-fundo-secundario p-4 rounded-xl flex items-center space-x-3 shadow-lg cursor-pointer hover:bg-campo message-unread">
            <img src="https://placehold.co/40x40/BAE6FD/FFFFFF?text=CS" alt="Avatar Clínica" className="w-10 h-10 rounded-full" />
            <div className="flex-1 overflow-hidden">
              <div className="flex justify-between items-baseline">
                <p className="font-semibold text-texto-principal text-sm truncate">Clínica VidaPlus</p>
                <span className="text-xs text-ciano-vibrante whitespace-nowrap">Agora</span>
              </div>
              <p className="text-xs text-texto-secundario mt-1 truncate">Instruções importantes para a sua próxima consulta...</p>
            </div>
          </div>

          <div className="bg-fundo-secundario p-4 rounded-xl flex items-center space-x-3 shadow-lg cursor-pointer hover:bg-campo opacity-80">
            <img src="https://placehold.co/40x40/7DD3FC/FFFFFF?text=CA" alt="Avatar Dr. Carlos" className="w-10 h-10 rounded-full" />
            <div className="flex-1 overflow-hidden">
              <div className="flex justify-between items-baseline">
                <p className="text-texto-principal text-sm truncate">Dr. Carlos Andrade</p>
                <span className="text-xs text-texto-secundario whitespace-nowrap">Ontem</span>
              </div>
              <p className="text-xs text-texto-secundario mt-1 truncate">Olá João, sobre o resultado do seu exame...</p>
            </div>
          </div>

          <div className="bg-fundo-secundario p-4 rounded-xl flex items-center space-x-3 shadow-lg cursor-pointer hover:bg-campo opacity-80">
            <img src="https://placehold.co/40x40/BAE6FD/FFFFFF?text=CS" alt="Avatar Clínica" className="w-10 h-10 rounded-full" />
            <div className="flex-1 overflow-hidden">
              <div className="flex justify-between items-baseline">
                <p className="text-texto-principal text-sm truncate">Clínica VidaPlus</p>
                <span className="text-xs text-texto-secundario whitespace-nowrap">3 dias atrás</span>
              </div>
              <p className="text-xs text-texto-secundario mt-1 truncate">Confirmação de agendamento</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


