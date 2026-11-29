export function Etiqueta(props) {
    return (
        <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-2">{props.titulo}</h2>
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">{props.descripcion}</span>
        </div>
    );
}