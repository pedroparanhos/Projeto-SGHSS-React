import { Calendar, FlaskConical, MonitorDot, Pilcrow } from 'lucide-react'

interface MyHistoryProps { onBack: () => void }

export default function MyHistory({ onBack }: MyHistoryProps) {
  return (
    <div className="screen screen-scrollable bg-fundo-principal h-full w-full">
      <div className="p-4 space-y-4">
        <header className="flex items-center space-x-4 mb-4">
          <button className="p-2" onClick={onBack}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-texto-principal w-6 h-6"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </button>
          <h1 className="text-xl font-bold">Histórico Clínico</h1>
        </header>

        <div className="bg-fundo-secundario p-4 rounded-xl shadow-lg">
          <h2 className="font-semibold text-base mb-3">Resumo Rápido</h2>
          <div className="space-y-2 text-sm">
            <p><strong className="text-texto-secundario">Tipo Sanguíneo:</strong> O+</p>
            <p><strong className="text-texto-secundario">Alergias:</strong> Penicilina</p>
            <p><strong className="text-texto-secundario">Condições Crónicas:</strong> Hipertensão</p>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3 text-base">Últimas Consultas</h2>
          <div className="space-y-3">
            <div className="bg-fundo-secundario p-4 rounded-xl space-y-2 shadow-lg opacity-90">
              <div className="flex items-start space-x-3">
                <img src="https://placehold.co/40x40/FBCFE8/FFFFFF?text=AS" alt="Foto" className="w-10 h-10 rounded-full" />
                <div className="flex-1">
                  <p className="font-semibold text-sm">Dra. Ana Sousa</p>
                  <p className="text-xs text-texto-secundario">Cardiologia</p>
                  <div className="flex items-center space-x-2 mt-1 text-xs text-texto-secundario">
                    <Calendar className="w-3 h-3" /><span>15 de set, 2025</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-campo pt-2 flex justify-end">
                <a href="#" className="text-xs text-ciano-vibrante font-semibold hover:underline">Ver detalhes</a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3 text-base">Resultados de Exames</h2>
          <div className="space-y-3">
            <div className="bg-fundo-secundario p-4 rounded-xl flex items-center justify-between shadow-lg hover:bg-campo cursor-pointer transition-colors">
              <div className="flex items-center space-x-3">
                <div className="bg-ciano-vibrante/20 p-2 rounded-lg"><FlaskConical className="text-ciano-vibrante w-5 h-5" /></div>
                <div>
                  <p className="font-semibold text-sm">Hemograma Completo</p>
                  <p className="text-xs text-texto-secundario">Realizado em 10 de set, 2025</p>
                </div>
              </div>
              <svg className="text-texto-secundario" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
            <div className="bg-fundo-secundario p-4 rounded-xl flex items-center justify-between shadow-lg hover:bg-campo cursor-pointer transition-colors">
              <div className="flex items-center space-x-3">
                <div className="bg-ciano-vibrante/20 p-2 rounded-lg"><MonitorDot className="text-ciano-vibrante w-5 h-5" /></div>
                <div>
                  <p className="font-semibold text-sm">Raio-X Tórax</p>
                  <p className="text-xs text-texto-secundario">Realizado em 05 de ago, 2025</p>
                </div>
              </div>
              <svg className="text-texto-secundario" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3 text-base">Receitas Médicas</h2>
          <div className="space-y-3">
            <div className="bg-fundo-secundario p-4 rounded-xl flex items-center justify-between shadow-lg hover:bg-campo cursor-pointer transition-colors">
              <div className="flex items-center space-x-3">
                <div className="bg-ciano-vibrante/20 p-2 rounded-lg"><Pilcrow className="text-ciano-vibrante w-5 h-5" /></div>
                <div>
                  <p className="font-semibold text-sm">Losartana 50mg</p>
                  <p className="text-xs text-texto-secundario">Emitida por Dra. Ana Sousa em 15 de set, 2025</p>
                </div>
              </div>
              <svg className="text-texto-secundario" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


