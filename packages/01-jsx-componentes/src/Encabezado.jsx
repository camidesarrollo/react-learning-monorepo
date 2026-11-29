export function Encabezado() {
    return (
        <header className="bg-gradient-to-r from-indigo-500 to-violet-600 text-white py-6 px-6 lg:px-8 rounded-t-3xl">
            <h2 className="text-2xl lg:text-3xl font-bold">Mi Aplicación</h2>
            <nav className="mt-2">
                <ul className="flex space-x-4">
                    <li><a href="#" className="hover:underline">Inicio</a></li>
                    <li><a href="#" className="hover:underline">Perfil</a></li>
                    <li><a href="#" className="hover:underline">Lista</a></li>
                </ul>
            </nav>
        </header>
    );
}