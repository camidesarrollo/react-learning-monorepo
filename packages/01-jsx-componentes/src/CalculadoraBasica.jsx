export function CalculadoraBasica({ a, b, operacion }) {
    let resultado;

    switch (operacion) {
        case "sumar":
            resultado = a + b;
            break;

        case "restar":
            resultado = a - b;
            break;

        case "multiplicar":
            resultado = a * b;
            break;

        case "dividir":
            resultado = b !== 0 ? a / b : "No se puede dividir por cero";
            break;

        default:
            resultado = 0;
    }

    const simbolos = {
        sumar: "+",
        restar: "-",
        multiplicar: "×",
        dividir: "÷"
    };

    return (
        <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Calculadora Básica
            </h3>

            <p className="text-2xl font-semibold text-indigo-600">
                {a} {simbolos[operacion]} {b} = {resultado}
            </p>
        </div>
    );
}