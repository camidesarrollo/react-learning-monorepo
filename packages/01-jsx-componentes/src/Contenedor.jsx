import {Boton} from "./Boton";
export function Contenedor(){
    return (
        <div className="lg:col-span-2 grid lg:grid-cols-[1fr_auto] gap-x-8 content-center items-center bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900">
                    Cada clic cuenta
                </h3>
                <p className="text-slate-500 mt-3">
                    Las grandes ideas empiezan con una pequeña acción.
                </p>
            </div>
            <Boton/>
        </div>
    )
}