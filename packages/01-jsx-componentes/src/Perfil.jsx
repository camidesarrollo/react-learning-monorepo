import { useState } from "react";

export function Perfil() {
    const datosPerfil = {
        nombre: "Camila",
        edad: 28,
        profesion: "Desarrolladora"
    }

    return (
        <ol type="I" className="space-y-3 text-lg">
            <li className="border-b border-slate-200 pb-3">
                Nombre: {datosPerfil.nombre}
            </li>
            <li className="border-b border-slate-200 pb-3">
                Edad: {datosPerfil.edad}
            </li>
            <li className="pb-3">
                Profesión: {datosPerfil.profesion}
            </li>
        </ol>
    );
}