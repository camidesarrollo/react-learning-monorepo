import { useState } from "react";

const OPERADORES = ["+", "-", "x", "÷"];

function calcular(a, b, operador) {
    switch (operador) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "x":
            return a * b;

        case "÷":
            // NaN "contagia" toda la operación y al final se muestra como Error
            return b !== 0 ? a / b : NaN;

        default:
            return b;
    }
}

// Pasa un número a texto, evitando cosas como 0.1 + 0.2 = 0.30000000000000004
function aTexto(numero) {
    return Number.isFinite(numero)
        ? String(Number(numero.toPrecision(15)))
        : "Error";
}

// Recibe ["2", "+", "3", "x", "4"] y devuelve "14".
// Respeta la prioridad: primero paréntesis, después x ÷, y al final + -
function evaluar(tokens) {
    let posicion = 0;

    function leerNumero() {
        const token = tokens[posicion++];

        if (token === "(") {
            const valor = leerSumas();
            posicion++; // saltar el ")"
            return valor;
        }

        return Number(token);
    }

    function leerMultiplicaciones() {
        let valor = leerNumero();

        while (tokens[posicion] === "x" || tokens[posicion] === "÷") {
            const operador = tokens[posicion++];
            valor = calcular(valor, leerNumero(), operador);
        }

        return valor;
    }

    function leerSumas() {
        let valor = leerMultiplicaciones();

        while (tokens[posicion] === "+" || tokens[posicion] === "-") {
            const operador = tokens[posicion++];
            valor = calcular(valor, leerMultiplicaciones(), operador);
        }

        return valor;
    }

    return aTexto(leerSumas());
}

// "7040" -> "7.040" | "1234.5" -> "1.234,5"
function formatear(texto) {
    if (isNaN(Number(texto)) || texto.includes("e")) {
        return texto;
    }

    const [entero, decimales] = texto.split(".");
    const enteroFormateado = entero.replace(/\B(?=(\d{3})+$)/g, ".");

    return decimales === undefined
        ? enteroFormateado
        : `${enteroFormateado},${decimales}`;
}

// ["5", "-", "-3"] -> "5-(-3)"
function formatearOperacion(tokens) {
    return tokens
        .map((token, index) => {
            const esNegativo = Number(token) < 0;
            return esNegativo && index > 0
                ? `(${formatear(token)})`
                : formatear(token);
        })
        .join("");
}

// Achicar la letra cuando el texto no cabe
function elegirTamano(texto, grande, mediano, chico) {
    if (texto.length > 14) return chico;
    if (texto.length > 7) return mediano;
    return grande;
}

export function Calculadora() {
    const [pantalla, setPantalla] = useState("0");
    const [tokens, setTokens] = useState([]);
    const [esperandoNuevoNumero, setEsperandoNuevoNumero] = useState(false);
    const [historial, setHistorial] = useState([]);
    const [oscuro, setOscuro] = useState(
        () => localStorage.getItem("tema") === "oscuro"
    );

    const botones = [
        ["AC", "()", "%", "÷"],
        ["7", "8", "9", "x"],
        ["4", "5", "6", "-"],
        ["1", "2", "3", "+"],
        [".", "0", "+/-", "="]
    ];

    function obtenerEstilos(boton, indexFila) {
        if (indexFila === 0) {
            return "h-16 rounded-2xl bg-[#f4f3f3] text-2xl font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200";
        }
           if (boton === "=") {
            return "h-16 rounded-2xl bg-[#36D37E] text-white text-5xl shadow-lg";
        }

        if(boton == "()" || boton == "%" ||  boton == "÷"){
            return "h-16 text-4xl text-[#36D37E]"
        }

        if (!isNaN(Number(boton)) && boton !== "") {
            return "h-16 text-4xl text-slate-700 dark:text-slate-100";
        }

        if (boton === "." || boton === "+/-") {
            return "h-16 text-3xl text-slate-700 dark:text-slate-100";
        }

        return "h-16 text-4xl text-[#36D37E]";
    }

    // Datos que se calculan a partir del estado en cada render
    const ultimoToken = tokens.at(-1);
    const cierraParentesis = ultimoToken === ")";
    const parentesisAbiertos =
        tokens.filter(token => token === "(").length -
        tokens.filter(token => token === ")").length;

    function cambiarTema(esOscuro) {
        setOscuro(esOscuro);
        localStorage.setItem("tema", esOscuro ? "oscuro" : "claro");
    }

    // Deja la calculadora como recién abierta (el tema se conserva)
    function reiniciar() {
        setPantalla("0");
        setTokens([]);
        setEsperandoNuevoNumero(false);
        setHistorial([]);
    }

    function handleOnclick(boton) {

        // Limpiar calculadora (el historial se conserva)
        if (boton === "AC") {
            setPantalla("0");
            setTokens([]);
            setEsperandoNuevoNumero(false);
            return;
        }

        const numero = String(Number(pantalla)); // "5." -> "5"
        const hayError = pantalla === "Error";

        // Seleccionar operador
        if (OPERADORES.includes(boton)) {
            if (hayError || (esperandoNuevoNumero && ultimoToken === "(")) {
                return;
            }

            if (cierraParentesis) {
                setTokens([...tokens, boton]);
            } else if (esperandoNuevoNumero && tokens.length > 0) {
                // Había un operador y aún no hay otro número: se reemplaza
                setTokens([...tokens.slice(0, -1), boton]);
            } else {
                setTokens([...tokens, numero, boton]);
            }

            setEsperandoNuevoNumero(true);
            return;
        }

        // Abrir o cerrar paréntesis
        if (boton === "()") {
            const hayNumeroNuevo =
                !esperandoNuevoNumero && !(tokens.length === 0 && pantalla === "0");

            if (parentesisAbiertos > 0 && (cierraParentesis || hayNumeroNuevo)) {
                setTokens(cierraParentesis ? [...tokens, ")"] : [...tokens, numero, ")"]);
            } else {
                // 5( y )( se entienden como multiplicación
                if (cierraParentesis) {
                    setTokens([...tokens, "x", "("]);
                } else if (hayNumeroNuevo) {
                    setTokens([...tokens, numero, "x", "("]);
                } else {
                    setTokens([...tokens, "("]);
                }
                setPantalla("0");
            }

            setEsperandoNuevoNumero(true);
            return;
        }

        // Calcular resultado
        if (boton === "=") {
            const incompleta = esperandoNuevoNumero && !cierraParentesis;

            if (tokens.length === 0 || incompleta) {
                return;
            }

            const operacion = [
                ...tokens,
                ...(cierraParentesis ? [] : [numero]),
                ...Array(parentesisAbiertos).fill(")") // cerrar los que faltan
            ];
            const resultado = evaluar(operacion);

            // Guardar la operación en el historial
            setHistorial(prev => [
                ...prev,
                { operacion: formatearOperacion(operacion), resultado }
            ]);

            setPantalla(resultado);
            setTokens([]);
            setEsperandoNuevoNumero(true);
            return;
        }

        // Cambiar signo y porcentaje
        if (boton === "+/-" || boton === "%") {
            // Todavía no hay un número que modificar
            if (hayError || (esperandoNuevoNumero && tokens.length > 0)) {
                return;
            }

            setPantalla(aTexto(boton === "%" ? Number(pantalla) / 100 : Number(pantalla) * -1));
            return;
        }

        // Ingresar números y decimales
        if (esperandoNuevoNumero) {
            if (cierraParentesis) {
                setTokens([...tokens, "x"]); // (2+3)4 -> (2+3)x4
            }
            setPantalla(boton === "." ? "0." : boton);
            setEsperandoNuevoNumero(false);
            return;
        }

        setPantalla(prev => {
            if (boton === "." && prev.includes(".")) {
                return prev;
            }

            return prev === "0" && boton !== "."
                ? boton
                : prev + boton;
        });
    }

    // Datos del display
    const ultima = historial.at(-1);

    const mostrandoResultado =
        ultima !== undefined &&
        tokens.length === 0 &&
        esperandoNuevoNumero &&
        pantalla === ultima.resultado;

    // Si el resultado está en pantalla, arriba va la operación anterior a esa
    const anterior = mostrandoResultado ? historial.at(-2) : ultima;

    let operacionActual = "";
    if (mostrandoResultado) {
        operacionActual = ultima.operacion;
    } else if (tokens.length > 0) {
        operacionActual = formatearOperacion(
            esperandoNuevoNumero ? tokens : [...tokens, pantalla]
        );
    }

    const textoAnterior = anterior
        ? `${anterior.operacion} = ${formatear(anterior.resultado)}`
        : "";

    const textoPantalla = mostrandoResultado
        ? `= ${formatear(pantalla)}`
        : formatear(pantalla);

    return (
        <div className="flex justify-center">

            <div className={`${oscuro ? "dark" : ""} w-full max-w-[360px] h-[760px] bg-[#f7f6f6] dark:bg-slate-900 rounded-[28px] shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors`}>

                {/* Header */}
                <div className="flex justify-between items-center px-7 pt-5">

                    <div className="bg-white dark:bg-slate-800 rounded-xl px-4 py-2 flex items-center gap-4 shadow-sm">
                        <button
                            type="button"
                            aria-label="Tema claro"
                            aria-pressed={!oscuro}
                            className={oscuro ? "text-slate-500" : "text-[#36D37E]"}
                            onClick={() => cambiarTema(false)}
                        >
                            ☼
                        </button>
                        <button
                            type="button"
                            aria-label="Tema oscuro"
                            aria-pressed={oscuro}
                            className={oscuro ? "text-[#36D37E]" : "text-slate-400"}
                            onClick={() => cambiarTema(true)}
                        >
                            ☾
                        </button>
                    </div>

                    <button
                        type="button"
                        aria-label="Reiniciar calculadora"
                        className="text-3xl text-slate-700 dark:text-slate-200"
                        onClick={reiniciar}
                    >
                        ↺
                    </button>

                </div>

                {/* Display */}
                <div className="h-[270px] flex flex-col justify-end items-end px-8 pb-12 text-right">
                    {textoAnterior && (
                        <p className={`${elegirTamano(textoAnterior, "text-2xl", "text-2xl", "text-lg")} max-w-full break-all text-slate-300 dark:text-slate-500 mb-5`}>
                            {textoAnterior}
                        </p>
                    )}

                    {operacionActual && (
                        <p className={`${elegirTamano(operacionActual, "text-4xl", "text-3xl", "text-xl")} max-w-full break-all text-slate-800 dark:text-slate-200 font-light`}>
                            {operacionActual}
                        </p>
                    )}

                    <h1 className={`${elegirTamano(textoPantalla, "text-[82px]", "text-4xl", "text-2xl")} max-w-full break-all leading-none font-extralight text-slate-900 dark:text-white mt-2`}>
                        {textoPantalla}
                    </h1>
                </div>

                {/* Keyboard */}
                <div className="bg-white dark:bg-slate-800 rounded-t-[40px] h-[440px] p-7">

                    <div className="grid grid-cols-4 gap-x-5 gap-y-3">

                        {botones.flat().map((boton, index) => {

                            const indexFila = Math.floor(index / 4);

                            return (
                                <button
                                    key={index}
                                    type="button"
                                    className={obtenerEstilos(boton, indexFila)}
                                    onClick={() => handleOnclick(boton)}
                                >
                                    {boton}
                                </button>
                            );
                        })}

                    </div>

                </div>

            </div>
        </div>
    );
}
