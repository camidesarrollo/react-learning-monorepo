export function Nav(){
    return (
         <nav className="flex items-center justify-between">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600"></div>
        <h1 className="text-xl font-bold text-slate-900">
          Hola, Mundo
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-10">
        <a href="#" className="text-indigo-600 font-semibold border-b-2 border-indigo-600 pb-1">
          Inicio
        </a>

        <a href="#" className="text-slate-600 hover:text-slate-900">
          Componentes
        </a>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
            C
          </div>
          <span className="font-medium text-slate-700">
            Camila
          </span>
        </div>
      </div>

    </nav>
    )
}