interface LoginProps { onEnter: () => void; onGoRegister: () => void }

export default function Login({ onEnter, onGoRegister }: LoginProps) {
  return (
    <div className="screen">
      <div className="w-full max-w-sm mx-auto bg-fundo-secundario rounded-xl shadow-lg p-8 space-y-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-24 h-24 bg-ciano-vibrante rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">LOGO</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">VidaPlus SGHSS</h1>
          <p className="text-texto-secundario">Acesse sua conta para continuar</p>
        </div>
        <form className="space-y-6" onSubmit={(e)=>{e.preventDefault(); onEnter()}}>
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-texto-secundario">Login</label>
            <div className="mt-2">
              <input id="login-email" name="login" type="text" required placeholder="Digite o seu CPF ou E-mail" className="block w-full rounded-md border-0 bg-campo p-3 placeholder:text-texto-secundario focus:ring-2 focus:ring-inset focus:ring-ciano-vibrante sm:text-sm" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="block text-sm font-medium text-texto-secundario">Palavra-passe</label>
              <div className="text-sm">
                <a href="#" className="font-semibold text-ciano-vibrante hover:text-azul-suave">Esqueceu a senha?</a>
              </div>
            </div>
            <div className="mt-2">
              <input id="login-password" name="password" type="password" required placeholder="••••••••" className="block w-full rounded-md border-0 bg-campo p-3 placeholder:text-texto-secundario focus:ring-2 focus:ring-inset focus:ring-ciano-vibrante sm:text-sm" />
            </div>
          </div>
          <div>
            <button type="submit" className="flex w-full justify-center rounded-md bg-ciano-vibrante px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-azul-suave transition-colors duration-200">Entrar</button>
          </div>
        </form>
        <p className="mt-10 text-center text-sm text-texto-secundario">
          Não tem uma conta?
          <button className="font-semibold leading-6 text-ciano-vibrante hover:text-azul-suave ml-1" onClick={onGoRegister}>Crie uma agora</button>
        </p>
      </div>
    </div>
  )
}


