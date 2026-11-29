
import { useState } from "react";

export function Operador() {
    const [edad, setEdad] = useState("");
    const [mensaje, setMensaje] = useState("");

    function calcularEdad(){
        if (edad === "") return;
        setMensaje(edad >= 18 ? "Es mayor de edad" : "Es menor de edad")
    }
    return (
        <form className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900">
                Calculadora de edad
            </h3>

            <p className="text-slate-500 mt-2">
                Ingresa una edad para comenzar.
            </p>

            <label htmlFor="edad" className="block text-sm font-semibold text-slate-700 mt-6 mb-2">Edad</label>

            <div className="relative">
                <input
                    type="number"
                    id="edad"
                    name="edad"
                    value={edad}
                    onChange={(e) => setEdad(e.target.value)}
                    required
                    min="1"
                    className="w-full border border-slate-200 rounded-xl pl-4 pr-16 py-3 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    años
                </span>
            </div>

            <input
                type="button"
                value="Calcular"
                onClick={calcularEdad}
                className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:opacity-90 cursor-pointer"
            />

            {
                mensaje !== "" && (
                    <span className="block mt-4 text-center font-medium text-slate-700">
                        {mensaje}
                    </span>
                )
            }
        </form>
    );
}
