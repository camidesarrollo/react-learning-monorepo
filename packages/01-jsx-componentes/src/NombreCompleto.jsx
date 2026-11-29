export function NombreCompleto() {
    const nombre = "Camila";
    const apellido = "Zaragoza";

    return (
        <p className="mt-4 text-lg font-semibold text-indigo-600">
            {`${nombre} ${apellido}`}
        </p>
    );
}