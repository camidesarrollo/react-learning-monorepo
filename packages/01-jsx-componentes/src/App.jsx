import { Saludo } from "./Saludo"
import { Tarjeta } from "./Tarjeta"
import { Contenedor } from "./Contenedor"
import { Fragmentos } from "./Fragmentos";
import { Expresiones } from "./Expresiones";
import { Operador } from "./Operador"
import { Lista } from "./Lista"
import { Nombre } from "./Nombre"
import { Icono } from "./Icono"
import { Card } from "./Card"
import { ChildrenCard } from "./ChildrenCard";
import { Nulo } from "./Nulo";
import { Header } from "./Header";
import { Nav } from "./Nav"
import { Perfil } from "./Perfil"
import {NombreCompleto} from "./NombreCompleto"
import { Calculadora } from "./Calculadora";
import { ImagenProducto } from "./ImagenProducto";
import { Layout } from "./Layout";
import { Encabezado } from "./Encabezado";
import { Contenido } from "./Contenido";
import { CalculadoraBasica } from "./CalculadoraBasica";
import { Etiqueta } from "./Etiqueta";
function App() {
  const producto = "Notebook";
  const detailsProducto = {
        imagen: {
          src: "https://audiomusicacl.vtexassets.com/arquivos/ids/215606/V2-213801-ROCKSTARTER_WH_PACK_GUITARRA_ELECTRICA_FREEMAN.jpg?v=639265624433270000",
          alt: "Pack de guitarra eléctrica Freeman Rockstarter - White",
        },
        categorias: ["Instrumentos de cuerda", "Guitarras"],
        title: "Pack de guitarra eléctrica Freeman Rockstarter - White",
        description: "El Pack Rockstarter de Freeman es la opción perfecta para quienes desean iniciarse en el mundo de la guitarra eléctrica con un set completo, confiable y accesible. Incluye una guitarra estilo Strato en pulcro color blanco con pickguard negro en estilo vintage, con cuerpo de tilo, un mástil delgado de arce y un diapasón en palo de rosa, combinación que asegura comodidad, ligereza y una digitación amigable para el principiante, ayudando al desarrollo progresivo de la técnica.",
        cantidadResenas: 24,
        precioNormal: 199990,
        precioOferta: 149990

    }
  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-50 min-h-screen">
      <Header>
        <Nav />
      </Header>
      <Layout>
        <Encabezado/>
        <Contenido/>
      </Layout>
      <main className="max-w-7xl mx-auto px-6">

        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center py-6 lg:py-10">

          <div>

            <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm">
              TU ESPACIO INTERACTIVO
            </span>
            {/* Aprendiendo react a hacer comentarios */}
            <Saludo />
            <Tarjeta />

          </div>

          <div className="flex justify-center">
            <div className="w-[400px] max-w-full h-48 lg:h-64 bg-gradient-to-br from-violet-300 to-indigo-500 rounded-[40px] opacity-90 shadow-2xl flex items-center justify-center">
              <span className="text-5xl lg:text-7xl text-white font-bold">
                &lt;/&gt;
              </span>
            </div>
          </div>

        </section>

        {/* Contador y calculadora */}
        <section className="grid lg:grid-cols-3 gap-8">
          <Contenedor />
          <Operador />
        </section>

        {/* Información y animales */}
        <section className="grid lg:grid-cols-3 gap-8 mt-8">

          <div className="lg:col-span-2 bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-900">
              Un lugar para experimentar
            </h3>
            <Fragmentos />
            <a href="#" className="inline-flex mt-6 text-indigo-600 font-semibold">
              Sigue explorando →
            </a>
          </div>

          <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900">
              Tus animales
            </h3>
            <p className="text-slate-500 mt-2">
              Una pequeña lista de amigos.
            </p>
            <Lista />
          </div>

        </section>

        {/* Resto de los ejercicios */}
        <section className="grid lg:grid-cols-3 gap-8 mt-8">

          <Card>
            <ChildrenCard />
          </Card>

          <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <Icono />
            <p className="mt-4 text-center text-xl font-semibold text-slate-700">
              2 + 2 = <Expresiones />
            </p>
          </div>

        </section>

        <Nulo />
        <section className="grid md:grid-cols-2 gap-8 mt-8">
          <h2 className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100 text-3xl font-bold text-slate-900 flex items-center justify-center">
            {producto}
          </h2>
          <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg border border-slate-100">
            <Perfil />
            <NombreCompleto/>
          </div>
        </section>
        {/* Calculadora y producto, lado a lado desde tablet */}
        <section className="grid md:grid-cols-2 gap-8 mt-8 items-center">
          <Calculadora/>
          <ImagenProducto producto={detailsProducto}/>
        </section>
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            <CalculadoraBasica a={10} b={5} operacion="sumar" />
            <CalculadoraBasica a={5} b={3} operacion="restar" />
            <CalculadoraBasica a={15} b={4} operacion="multiplicar" />
            <CalculadoraBasica a={16} b={3} operacion="dividir" />
            <CalculadoraBasica a={9} b={0} operacion="dividir" />
        </section>
        <section className="grid md:grid-cols-2 gap-8 mt-8">
          <Etiqueta titulo="Etiqueta 1" descripcion="Esta es la descripción de la etiqueta 1." />
          <Etiqueta titulo="Etiqueta 2" descripcion="Esta es la descripción de la etiqueta 2." />
        </section>


        <footer className="mt-12 py-8 border-t border-slate-200 flex flex-wrap gap-4 justify-between items-center">
          <p className="text-slate-500">
            Hecho con curiosidad.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <Nombre nombre={"Camila"} />
          </div>
        </footer>

      </main>
    </div>
  )
}

export default App
