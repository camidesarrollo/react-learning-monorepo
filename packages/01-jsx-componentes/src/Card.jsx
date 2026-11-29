export function Card({children}){
    return (
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Contenidos</h2>

            {children}

        </div>
    )
}