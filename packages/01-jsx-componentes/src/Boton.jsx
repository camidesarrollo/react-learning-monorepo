
import { useState } from "react";

export function Boton() {
    const [state, setState] = useState(0);
    const [mensaje, setMensaje] = useState("");

    function handleOnclick() {
        const cantidad = state + 1;

        setState(cantidad);

        if (cantidad % 2 === 0) {
            setMensaje("Hola");
        } else {
            setMensaje("Chao");
        }
    }

    return (
        <>
            <div className="flex items-center gap-6 mt-8">
                <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg hover:scale-105 transition cursor-pointer" type="button" onClick={handleOnclick}>
                    Click Me →
                </button>

                {mensaje !== "" && (
                    <span className="text-xl text-slate-700">{mensaje} 👋</span>
                )}
            </div>

            <div className="mt-8 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 bg-slate-50 rounded-3xl p-6 text-center min-w-[190px]">
                <p className="text-sm font-semibold text-slate-500 uppercase">
                    Clicks Totales
                </p>
                <p className="text-5xl font-extrabold text-indigo-600 mt-2">
                    {state}
                </p>
            </div>
        </>
    );
}
