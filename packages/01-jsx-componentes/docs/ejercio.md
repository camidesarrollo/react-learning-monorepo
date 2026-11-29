# React — Módulo 01: JSX y Componentes

## Objetivo

Perder el miedo a la sintaxis de JSX, comprender cómo funcionan los componentes de React y aprender a construir interfaces reutilizables mediante la composición de componentes.

Al finalizar este módulo deberías ser capaz de:

- Comprender la sintaxis básica de JSX.
- Crear y reutilizar componentes funcionales.
- Utilizar expresiones JavaScript dentro de JSX.
- Recibir y utilizar propiedades (`props`).
- Componer componentes mediante `children`.
- Implementar renderizado condicional.
- Construir pequeñas interfaces utilizando componentes independientes.

## Reglas generales

1. Cada ejercicio debe resolverse utilizando React.
2. Utiliza componentes funcionales.
3. Escribe los componentes con nombres en PascalCase.
4. Utiliza JSX para construir la interfaz.
5. Evita copiar soluciones: intenta resolver cada ejercicio por tu cuenta.
6. No avances al siguiente nivel sin comprender los conceptos anteriores.
7. Puedes utilizar CSS para mejorar la presentación cuando sea necesario.

---

# Nivel inicial — Primeros pasos con JSX (1–15)

**Objetivo:** Familiarizarse con la sintaxis de JSX y aprender a crear los primeros componentes de React.

1. [x] **Primer componente:** Crea un componente `Saludo` que muestre un elemento `<h1>` con el texto "Hola, Mundo".

2. [x] **Estructura HTML:** Crea un componente `Tarjeta` que renderice un `<div>` con un borde y un texto en su interior.

3. [x] **Componentes anidados:** Crea un componente `Boton` y anídalo dentro de un componente `Contenedor`.

4. [x] **Fragmentos:** Crea un componente que retorne un fragmento (`<>...</>`) con dos párrafos, sin utilizar un `<div>` adicional.

5. [x] **Expresiones JavaScript:** Renderiza una expresión JavaScript simple (`{2 + 2}`) dentro de JSX.

6. [x] **Operador ternario:** Utiliza un operador ternario para mostrar "Mayor de edad" o "Menor de edad", según una variable numérica.

7. [x] **Clases CSS:** Añade una clase CSS a un elemento JSX utilizando el atributo `className`.

8. [x] **Listas estáticas:** Crea un componente `Lista` que renderice un `<ul>` con tres elementos `<li>`.

9. [x] **Comentarios JSX:** Utiliza un comentario (`{/* ... */}`) dentro de un bloque JSX.

10. [x] **Primeras props:** Crea un componente que reciba un nombre mediante `props` y lo muestre dentro de un `<span>`.

11. [x] **Estilos en línea:** Renderiza un elemento JSX utilizando el atributo `style` para definir propiedades CSS.

12. [x] **Imágenes:** Crea un componente `Icono` que renderice una imagen (`<img>`) utilizando los atributos `src` y `alt`.

13. [x] **Propiedad children:** Anida un componente dentro de otro y muestra su contenido mediante `props.children`.

14. [x] **Renderizado nulo:** Crea un componente que retorne `null`. Comprueba que no se renderice ningún elemento en pantalla.

15. [x] **Desafío — Layout:** Crea un componente `Layout` que envuelva a otros dos componentes hijos.

---

# Nivel 1 — Sintaxis e interpolación de JSX (16–20)

**Objetivo:** Comprender cómo integrar variables, expresiones y operaciones JavaScript dentro de JSX.

16. [x] **Interpolación de variables:** Crea una variable `producto` con el valor `"Notebook"` y muestra su contenido dentro de un `<h2>`.

17. [x] **Múltiples expresiones:** Crea un componente `Perfil` que muestre tu nombre, edad y profesión utilizando variables JavaScript.

18. [x] **Concatenación de cadenas:** Crea un componente `NombreCompleto` que combine las variables `nombre` y `apellido` para mostrar el nombre completo.

19. [x] **Operaciones matemáticas:** Crea un componente `Calculadora` que reciba dos números y muestre:
    - Suma.
    - Resta.
    - Multiplicación.
    - División.

    > **Paso a paso.** Como ya existe `Calculadora.jsx` (la interactiva), crea este ejercicio en un archivo nuevo: `CalculadoraBasica.jsx`. Haz un paso a la vez y revisa el navegador antes de seguir.
    >
    > **Paso 1 — Un componente que se vea.** Crea `CalculadoraBasica` y haz que solo retorne un `<div>` con un `<h2>Calculadora</h2>`. Impórtalo en `App.jsx` y úsalo como `<CalculadoraBasica />`.
    > ✔️ *Compruebas:* aparece el título "Calculadora" en la página.
    >
    > **Paso 2 — Enviar los números desde afuera.** En `App.jsx`, pásale dos props: `<CalculadoraBasica a={10} b={5} />`.
    > Fíjate en las llaves: `a={10}` envía el **número** 10, pero `a="10"` enviaría el **texto** "10". Con textos, `"10" + "5"` da `"105"` en vez de `15`.
    > ✔️ *Compruebas:* nada cambia todavía en pantalla. Es normal: el componente recibe los números, pero aún no los usa.
    >
    > **Paso 3 — Recibir los números.** Cambia la función para que reciba `props`: `function CalculadoraBasica(props)`. Dentro del JSX muestra `{props.a}` y `{props.b}` en un párrafo.
    > ✔️ *Compruebas:* se ve algo como "Números: 10 y 5".
    >
    > **Paso 4 — La primera operación.** Antes del `return`, crea una variable: `const suma = props.a + props.b;`. Después muéstrala en el JSX dentro de un `<p>`.
    > ✔️ *Compruebas:* se ve "Suma: 15".
    >
    > **Paso 5 — Las otras tres.** Repite el paso 4 para `resta`, `multiplicacion` y `division` (operadores `-`, `*` y `/`).
    > ✔️ *Compruebas:* con 10 y 5 ves 5, 50 y 2.
    >
    > **Paso 6 — Reutilizar.** En `App.jsx`, usa el componente una segunda vez con otros números: `<CalculadoraBasica a={8} b={2} />`.
    > ✔️ *Compruebas:* ves dos calculadoras con resultados distintos, usando el mismo componente. Esta es la idea central de las props.
    >
    > **Paso 7 (extra) — Dividir por cero.** Prueba con `b={0}`. ¿Qué muestra la división? Usa un operador ternario para mostrar "No se puede dividir por 0" cuando `b` sea `0`.
    >
    > **Paso 8 (extra) — Desestructurar.** En vez de `props.a` y `props.b`, recibe los valores así: `function CalculadoraBasica({ a, b })`. Después cambia el resto del código para usar `a` y `b` directamente.
    >
    > **Para pensar:** ¿por qué las operaciones van en variables **antes** del `return` y no escritas directamente dentro del JSX? Las dos formas funcionan. ¿Cuál se lee mejor?

20. [x] **Atributos dinámicos:** Crea un componente `ImagenProducto` que utilice variables para definir dinámicamente los atributos `src`, `alt` y `title` de una imagen.

---

# Nivel 2 — Estructura y composición de componentes (21–25)

**Objetivo:** Aprender a construir interfaces mediante componentes independientes, reutilizables y composables.

21. [x] **Componente reutilizable:** Crea un componente `Etiqueta` que reciba un texto mediante props y lo muestre dentro de un `<span>`.

22. **Composición con children:** Crea un componente `Caja` que reciba contenido mediante `props.children` y lo muestre dentro de un contenedor con borde.

23. **Composición de componentes:** Crea un componente `PerfilUsuario` que utilice los siguientes componentes:
    - `Avatar`: muestra una imagen del usuario.
    - `NombreUsuario`: muestra el nombre.
    - `Descripcion`: muestra una breve descripción.

24. **Fragmentos múltiples:** Crea un componente `Informacion` que retorne cinco elementos HTML diferentes sin utilizar un `<div>` contenedor.

25. **Componentes anidados:** Crea un componente `Pagina` que contenga tres componentes independientes:
    - `Header`.
    - `Main`.
    - `Footer`.

---

# Nivel 3 — Renderizado dinámico y condicional (26–30)

**Objetivo:** Aprender a controlar qué elementos se muestran en pantalla según variables y condiciones.

26. **Renderizado condicional:** Crea un componente `EstadoUsuario` que muestre "Conectado" o "Desconectado" según el valor de una variable booleana.

27. **Operador lógico AND (`&&`):** Crea un componente `Notificacion` que muestre un mensaje únicamente cuando la variable `mostrar` sea `true`.

28. **Operador ternario:** Crea un componente `Temperatura` que reciba una temperatura y muestre:
    - "Hace frío" si es inferior a 15 grados.
    - "Hace calor" si es igual o superior a 15 grados.

29. **Listas estáticas:** Crea un componente `Menu` que muestre cinco opciones de navegación utilizando elementos `<li>`.

30. **Expresiones dinámicas:** Crea un componente `ResumenCompra` que muestre:
    - Precio unitario de un producto.
    - Cantidad de unidades.
    - Total calculado mediante una operación matemática.

---

# Nivel 4 — Construcción de componentes reutilizables (31–34)

**Objetivo:** Aplicar los conceptos anteriores para construir componentes similares a los utilizados en aplicaciones reales.

31. **Tarjeta de producto:** Crea un componente `ProductoCard` que muestre:
    - Imagen del producto.
    - Nombre.
    - Descripción.
    - Precio.

32. **Tarjeta de usuario:** Crea un componente `UsuarioCard` que muestre:
    - Avatar.
    - Nombre.
    - Correo electrónico.
    - Estado de conexión.

33. **Botón dinámico:** Crea un componente `Boton` que reciba las siguientes propiedades:
    - `texto`: contenido del botón.
    - `color`: color de fondo.
    - `deshabilitado`: determina si el botón está habilitado o deshabilitado.

34. **Badge de estado:** Crea un componente `EstadoPedido` que reciba un estado (`pendiente`, `enviado` o `entregado`) y muestre un texto y un color correspondiente a cada estado.

---

# Nivel 5 — Desafío integrador: Dashboard de productos (35)

**Objetivo:** Integrar los conocimientos adquiridos construyendo una pequeña interfaz compuesta por múltiples componentes reutilizables.

35. **Desafío final — Dashboard de productos**

Construye un pequeño dashboard que contenga los siguientes componentes:

**1. Header**
- Muestra el título del dashboard.
- Incluye una descripción breve.

**2. Sidebar**
- Muestra un menú de navegación.
- Incluye al menos cuatro opciones.

**3. ProductoCard**
- Muestra la información de un producto.
- Debe ser reutilizable para representar varios productos.

**4. Estadisticas**
- Muestra tres indicadores diferentes.
- Por ejemplo: total de productos, productos disponibles y productos agotados.

**5. Footer**
- Muestra información de copyright.
- Incluye el nombre de la aplicación.

### Requisitos del desafío

- Cada sección debe ser un componente independiente.
- El componente principal debe encargarse de componer el dashboard.
- Utiliza props para enviar información entre componentes.
- Utiliza `children` cuando corresponda.
- Evita repetir código innecesariamente.
- Organiza los componentes en archivos independientes.
- Aplica estilos CSS para conseguir una interfaz ordenada.

### Resultado esperado

Una interfaz similar a un dashboard administrativo, con navegación lateral, encabezado, estadísticas, tarjetas de productos y pie de página.

---

## Checklist de aprendizaje

Antes de continuar con el siguiente módulo de React, comprueba que puedes realizar estas tareas sin consultar soluciones:

- [ ] Crear componentes funcionales.
- [ ] Comprender y escribir JSX.
- [ ] Insertar expresiones JavaScript dentro de JSX.
- [ ] Utilizar `className` y `style`.
- [ ] Crear y reutilizar componentes.
- [ ] Recibir y utilizar props.
- [ ] Utilizar `props.children`.
- [ ] Componer componentes independientes.
- [ ] Utilizar fragmentos de React.
- [ ] Implementar renderizado condicional.
- [ ] Utilizar operadores lógicos y ternarios.
- [ ] Construir una interfaz pequeña utilizando componentes reutilizables.

**Criterio para avanzar:** Debes poder completar el desafío integrador sin copiar una solución existente y explicar qué responsabilidad tiene cada componente.