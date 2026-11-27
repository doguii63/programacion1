/* ============================================================
   PROGRAMACIÓN I - Sitio de estudio para el FINAL
   Contenido basado en los TPs de la UNLPam (Dr. Oscar Testa)
   y las diapositivas Pitch enlazadas en "resumen programacion 1".
   ============================================================ */

const TOPICS = [];

/* ---------- TEMA 1: PROGRAMACIÓN MODULAR ---------- */
TOPICS.push({
  id: 'modular',
  icon: '🧩',
  title: 'Programación Modular',
  resumen: 'Programación estructurada, módulos, funciones y procedimientos, ámbito, parámetros por valor y por referencia.',
  slides: [
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/fa756096-315a-4bde-a3a1-a14c639e44a2',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/4664cb7d-66f3-463b-a898-3efc11747668',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/64eb341a-2456-4db9-8bf0-9c33a6512da3',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/7babd751-10e3-424b-937c-5beff4b4bed6',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/3877009a-3c01-4305-948b-761c7ef53b09',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/3f603007-e2c3-49ad-81ed-171c09844057',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/865db968-4b32-4631-87c2-473aa9603da9',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/acb21785-dcdc-45e2-98fa-8adb39fbfcc8',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/59bbbd49-b4fe-48aa-ae3c-8c7a4847d629',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/57beb470-c6c3-4223-9670-7722c2b3391d',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/6048692a-31d4-472d-9018-725e4a0df9c5',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/8c68798e-84dc-44bb-86cf-96439f4aa3ea',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/68c2d266-02b0-48c9-abe7-2b2bbbe5663e',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/068f0ec5-55eb-4a05-8560-4b129cdd89dd',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/0c28b292-62eb-4eb4-a764-5fe595927f97',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/2f25f2ea-9994-441f-8a4f-e7823737c056',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/88f2770d-97e5-41f9-b59c-6f1a61401285',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/db168240-00ca-436c-96e2-c7514fe3519e',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/fc068d8c-be3c-4297-9cae-51c2e53c6e8a',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/2b9f3a6b-3447-48b0-9141-48e09bcbac75',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/77acbcbf-328f-4f14-bff2-3e83c68e55ae',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/5eec09a9-d571-4945-9aa6-ca19e413a7b8',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/ecad89a6-870e-4db1-a62c-2bdc1bc91291',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/9e95b78f-238f-4cc1-8e51-1c8a4776e0b5',
    'https://pitch.com/v/programacin-i---programacin-modular-qfykbv/9d33f917-40c7-4eb4-9d9e-abab6f59321d'
  ],
  simple: `
    <h3>La idea en una frase</h3>
    <p>En vez de escribir un programa gigante, lo <b>dividimos en pedacitos</b> (módulos), y a cada pedacito le damos un nombre y una tarea concreta. Es como armar un mueble: no haces todo de una vez, primero los tornillos, luego los paneles, y al final unís todo.</p>
    <h3>¿Por qué existe?</h3>
    <p>Al principio los programas se escribían "de corrido" y se saltaba de una línea a otra con la instrucción <b>GOTO</b>. Eso generaba programas imposibles de entender, el famoso <i>"plato de fideos"</i>: no se sabía dónde empezaba ni terminaba nada. De ahí nació la <b>programación estructurada</b>: un solo punto de entrada y uno de salida, sin saltos locos, y usando solo <b>secuencia</b> (una instrucción tras otra), <b>selección</b> (si/entonces) e <b>iteración</b> (repetir).</p>
    <h3>¿Cómo se aplica?</h3>
    <p>Cuando un problema es muy grande, se aplica la técnica de <b>"Divide y vencerás"</b>: lo partimos en subproblemas más pequeños. Cada subproblema se resuelve con un <b>subalgoritmo</b> o <b>módulo</b>, que en los lenguajes se llama <b>función</b> o <b>procedimiento</b>.</p>
    <h3>Función vs. Procedimiento</h3>
    <ul>
      <li><b>Función:</b> recibe valores y <b>devuelve UN resultado</b> en su propio nombre. Se usa dentro de una expresión, por ejemplo: <code>escribir(raiz2(16))</code>.</li>
      <li><b>Procedimiento:</b> solo <b>hace una tarea</b> (llenar un vector, mostrar datos). No devuelve nada "en su nombre": la información entra y sale por sus <b>parámetros</b>.</li>
    </ul>
    <h3>Los parámetros: cómo se pasan los datos</h3>
    <ul>
      <li><b>Paso por valor:</b> el módulo recibe una <b>copia</b>. Si lo modifica, el original no cambia (solo entra información).</li>
      <li><b>Paso por referencia:</b> el módulo recibe la <b>dirección de memoria</b> de la variable original. Si lo modifica, <b>el original sí cambia</b> (entra y sale información).</li>
    </ul>
    <h3>Ventajas de modularizar</h3>
    <ul>
      <li><b>Trabajo en equipo:</b> cada programador hace un módulo distinto.</li>
      <li><b>Mantenimiento:</b> cambio un módulo sin romper los demás.</li>
      <li><b>Reutilización:</b> escribo la tarea una vez y la uso mil veces.</li>
    </ul>`,
  tecnico: `
    <h3>Programación estructurada</h3>
    <p>Paradigma orientado a mejorar la <b>claridad, calidad y tiempo de desarrollo</b>. Se fundamenta en el <b>teorema de Böhm y Jacopini</b>: todo programa puede escribirse usando únicamente tres estructuras de control — <b>secuencia</b>, <b>selección</b> e <b>iteración</b>. Un programa es <b>propio</b> si:</p>
    <ul>
      <li>Tiene un único punto de entrada y uno de salida (ejecución en secuencia; se descarta <code>GOTO</code>).</li>
      <li>No posee bucles infinitos.</li>
      <li>Toda acción del algoritmo es alcanzable por algún camino de ejecución.</li>
    </ul>
    <p>Historia: década de 1960, Böhm y Jacopini, y el artículo de <b>Edsger Dijkstra</b> (1968) <i>"La sentencia GOTO, considerada perjudicial"</i>. Refuerzos teóricos: teorema del programa estructurado; prácticos: lenguajes como <b>ALGOL</b>.</p>
    <h3>Descomposición y diseño descendente</h3>
    <p>La resolución de problemas complejos se facilita dividiéndolos en subproblemas (<b>descomposición</b>, paradigma <i>"divide y vencerás"</i>). El <b>diseño descendente</b> (top-down) resuelve el problema efectuando descomposiciones sucesivas a través de <b>niveles de refinamiento</b>. La <b>programación modular</b> consiste en resolver de forma independiente los subproblemas resultantes. La <b>abstracción</b> permite representar los objetos relevantes del dominio del problema.</p>
    <h3>Módulos</h3>
    <p>Un <b>módulo</b> es un trozo de código (conjunto de instrucciones más definiciones de datos) que realiza una <b>tarea lógica determinada</b>, comunicándose con otros módulos y el programa principal. Características deseables: <b>pequeños y sencillos, legibles</b>, con estructuras de datos y controles adecuados y datos propios.</p>
    <h3>Reglas de ámbito (alcance de los datos)</h3>
    <p>En sistemas grandes surgen <b>efectos colaterales</b> (identificadores repetidos, modificaciones no previstas). Se resuelven con <b>ocultamiento de datos</b> + <b>parámetros</b>:</p>
    <ul>
      <li><b>Datos locales:</b> declarados dentro del módulo/subprograma.</li>
      <li><b>Datos globales:</b> declarados en el programa principal o al comienzo de las declaraciones.</li>
      <li><b>Ocultamiento:</b> todo dato relevante para un módulo debe ocultarse del resto; se protege su integridad y se evita declarar globales innecesarios.</li>
      <li><b>Alcance:</b> el alcance de un identificador es el bloque donde se declara. Si se redeclara en un bloque interno, este queda excluido del alcance del bloque externo.</li>
    </ul>
    <h3>Parámetros</h3>
    <p>Variables que <b>transferirán información entre módulos</b>. Un programa bien modularizado comparte datos <b>por parámetros</b>, no por globales.</p>
    <ul>
      <li><b>Formales:</b> los del módulo cuando se lo define.</li>
      <li><b>Actuales (reales):</b> los que se usan al invocarlo.</li>
      <li><b>Correspondencia posicional:</b> se emparejan por posición; ambas listas deben tener igual cantidad y tipos compatibles (la usa Pascal/Lazarus y la mayoría de los lenguajes).</li>
      <li><b>Correspondencia por nombre explícito:</b> se indica explícitamente qué actual corresponde a cada formal.</li>
    </ul>
    <p>Clasificación según la dirección del flujo de datos:</p>
    <ul>
      <li><b>De entrada:</b> solo transmiten información hacia el módulo.</li>
      <li><b>De salida:</b> solo devuelven resultados.</li>
      <li><b>De entrada/salida:</b> actúan en ambos sentidos.</li>
    </ul>
    <p>En Pascal: <b>por valor</b> (entrada: el formal recibe una <i>copia</i> del actual; los cambios no afectan al llamador) y <b>por referencia</b> (<code>var</code>: se pasa la <i>dirección de memoria</i>; la variable es compartida y puede modificarse — entrada/salida). Los de salida son un caso especial de entrada/salida.</p>
    <h3>Funciones y procedimientos en Pascal</h3>
    <pre>function suma(a, b: integer): integer;
begin
  suma := a + b;   { el resultado se asigna al nombre de la función }
end;

procedure llenar(a: arreglo; cant: integer);
var
  i: integer;
begin
  for i := 1 to cant do
    a[i] := 0;
end;</pre>
    <p>La función se invoca <b>dentro de una expresión</b> (donde pueda usarse un valor): <code>escribir(f(p1, p2, p3))</code>. El procedimiento se invoca por su nombre como una sentencia. Su nombre <b>no está asociado a ningún resultado</b>: la comunicación es por parámetros.</p>`,
  seudocodigo: `
    <h3>Esquema general de un módulo</h3>
    <pre>funcion nombre(p1: tipo; p2: tipo): tipoResultado
inicio
  ... cálculos ...
  nombre := resultado        // el resultado vive en el nombre
fin

procedimiento nombre(p1: tipo; p2 por referencia: tipo)
inicio
  ... tarea ...
  p2 := valorCalculado       // sale por parámetro por referencia
fin</pre>
    <h3>Valor vs. referencia: la diferencia clave</h3>
    <pre>procedimiento porValor(x: entero)
inicio
  x := x + 10      // modifica la COPIA
fin

procedimiento porReferencia(x por referencia: entero)   // Pascal: var x
inicio
  x := x + 10      // modifica el ORIGINAL del llamador
fin

algoritmo principal
variables n: entero
inicio
  n := 5
  porValor(n)        // n sigue valiendo 5
  porReferencia(n)   // n ahora vale 15
fin</pre>
    <h3>Caso de uso completo: mayor elemento de un arreglo</h3>
    <pre>funcion mayor(v: arreglo; n: entero): entero
variables i, maximo: entero
inicio
  maximo := v[1]
  para i := 2 hasta n hacer
    si v[i] &gt; maximo entonces
      maximo := v[i]
    fin_si
  fin_para
  mayor := maximo
fin</pre>
    <p class="nota">Fijate la decisión de diseño: <b>función</b> porque devuelve UN valor (el mayor). Si la tarea fuera "llenar el vector con ceros", sería <b>procedimiento</b> con el vector por referencia.</p>`,
  preguntas: [
    { q: '¿Qué establece el teorema de Böhm y Jacopini?', a: 'Que todo programa puede escribirse usando únicamente tres estructuras de control: secuencia, selección e iteración. Es la base teórica de la programación estructurada.' },
    { q: '¿Qué es un "programa propio"?', a: 'El que cumple: un solo punto de entrada y uno de salida, no posee bucles infinitos, y toda acción del algoritmo es alcanzable por algún camino de ejecución. Descarta el GOTO.' },
    { q: '¿Por qué Dijkstra criticaba el GOTO?', a: 'Porque los saltos incondicionales producían programas imposibles de entender y mantener ("plato de fideos"): no había clara distribución de responsabilidades ni organización del código.' },
    { q: 'Diferencia entre función y procedimiento.', a: 'La función recibe parámetros y devuelve UN resultado en su nombre, invocándose dentro de una expresión. El procedimiento realiza una tarea; no devuelve resultado en su nombre: la entrada/salida de información se hace por parámetros.' },
    { q: 'Parámetros formales vs. actuales.', a: 'Los formales aparecen en la definición del módulo; los actuales son los que se usan al invocarlo desde otro módulo o programa principal. En Pascal la correspondencia entre ambos es posicional.' },
    { q: '¿Qué es el paso por valor y el paso por referencia?', a: 'Por valor: el formal recibe una COPIA del actual; los cambios no afectan al llamador (parámetro de entrada). Por referencia: se pasa la dirección de memoria del actual; la variable es compartida y el módulo puede modificarla (entrada/salida). En Pascal se declara con var.' },
    { q: '¿Qué son datos locales y globales, y qué es el ocultamiento de datos?', a: 'Locales: declarados dentro del módulo. Globales: declarados en el programa principal. Ocultamiento: todo dato relevante para un módulo se oculta del resto para proteger su integridad y evitar efectos colaterales.' },
    { q: 'Mencione tres ventajas de la programación modular.', a: 'Trabajo en equipo (módulos independientes repartibles entre programadores), mantenimiento (modificar un módulo sin afectar los demás) y reutilización de código (escribir cada tarea una sola vez).' },
    { q: '¿Qué es el alcance de un identificador?', a: 'El bloque de programa donde se lo declara. Si el identificador se redeclara en un bloque interno, ese segundo queda excluido del alcance del primero.' }
  ],
  actividades: [
    { t: 'Clasifique: ¿función o procedimiento? a) calcular el promedio de notas; b) llenar una matriz con valores aleatorios; c) devolver el mayor elemento de un arreglo; d) mostrar un menú en pantalla.', a: 'a) Función (devuelve un valor: el promedio). b) Procedimiento (tarea sin valor de retorno; la matriz pasa por referencia). c) Función. d) Procedimiento.' },
    { t: 'Trace el siguiente fragmento: n:=5; porValor(n); porReferencia(n); escribir(n). ¿Qué imprime y por qué?', a: 'Imprime 15: porValor recibe una copia (n no cambia), porReferencia recibe la dirección de n y le suma 10 sobre el original (5+10=15).' },
    { t: 'Diseñe la descomposición modular de un programa que genera 10 números primos al azar, guarda el mayor y los muestra en un Memo (ejercicio del TP1).', a: 'Módulos posibles: función esPrimo(n):booleano; procedimiento generarPrimos(var v: arreglo) que usa esPrimo y random; función mayor(v):entero; procedimiento mostrarEnMemo(v). El programa principal solo coordina llamadas — eso es diseño descendente.' },
    { t: 'Escriba en Pascal una función que reciba dos enteros y devuelva su suma, y un procedimiento que llene un vector con un valor inicial pasado por parámetro.', a: 'function suma(a,b:integer):integer; begin suma:=a+b; end;  procedure llenar(var a:arreglo; cant,valor:integer); var i:integer; begin for i:=1 to cant do a[i]:=valor; end;  Nota: si el vector debe modificarse, pasa por referencia (var).' }
  ]
});

/* ---------- TEMA 2: ESTRUCTURAS FUNDAMENTALES DE DATOS ---------- */
TOPICS.push({
  id: 'estructuras',
  icon: '📦',
  title: 'Estructuras Fundamentales de Datos',
  resumen: 'Tipos de datos, registros, subrango, enumerados, conjuntos, arreglos de registros y estructuras como parámetros.',
  slides: [
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/bf6e239f-88bc-4454-a826-8a68ba872f12',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/f929fd96-99b1-415a-b7dd-70df9ae2aba9',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/17b2ef2a-443a-494e-823c-642e801000c1',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/bb5aaba9-63e1-4632-812e-ead49d44adf2',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/2a6aee9e-d710-4a08-ab6f-e2d23677feea',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/75cbe83a-7760-4efa-9e03-5abe146e0df5',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/d3308547-0bab-42d5-9dab-8e81a1516fa8',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/13298724-f8af-4121-bb2b-c756cff3c265',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/08063ac7-574b-474a-8951-542a171011b0',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/a6c49164-ca6d-4e36-8c77-3b9edcb30941',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/13a263a7-92c4-46bb-a7a0-de8f7eba300e',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/572b49c9-008b-4119-bd91-8550051dd803',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/cb0501ef-dd03-4fb2-a258-c37359242bfd',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/5a6d3622-8c00-42b1-81a8-70edf0c1e7e3',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/962a589c-07d2-44c4-b239-015546637b7b',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/229b516c-2410-4ecc-9937-25c4891b8988',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/39ce84e4-2003-4ba9-99fa-0b76cd163f6d',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/92f769aa-2a81-4b98-bd25-36eb3b3261b1',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/9a09a91f-752e-4656-a2c7-6ef28839d320',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/785cb6fd-e9d5-4606-87cb-ece5e56b4a71',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/c6424da1-ae51-49eb-bf81-d656a70caa2f',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/a5c40e98-9133-4fe6-9606-b3ed90dcfc82',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/2af18628-d987-4944-83f9-04b7d48f2cbd',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/9e0c9777-725d-4fb8-8e83-b60e6ca2c013',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/24e63b78-2acd-4d59-96d8-d60294e265fe',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/237adb96-0093-469d-843c-e2c77fc54b2b',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/9dd299b9-ca9d-4827-a4a0-5d843799e193',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/d812a0d7-1e8f-4106-90d6-23ac80023d79',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/b2ff6a79-b29d-4a16-b393-e46deeb481ad',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/eebce629-ec8d-4d09-b263-e3e00f67bd03',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/80dd429e-1919-47b3-8e8e-1df5b0cbe7a6',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/4ec8cfd6-b434-49b7-913f-28f2442522c9',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/d3d26a7d-520c-4d64-b646-d622eb2827c6',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/d5f5404f-1f1e-4b31-b81f-3fe41e77e3b5',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/79755d87-de18-42ab-8ea1-41f12cab1931',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/191b82b0-eabc-49b0-a95a-cd67ecc603f1',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/4efb4ad9-4007-4254-917e-e5b4399fe96c',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/ed0d0aab-67c7-4e1f-975a-36940fa9c033',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/43163674-92e9-4fa6-b824-67435a19c38e',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/2d63fded-a8d7-4880-bd18-30828240b6aa',
    'https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/5af1e7ef-76b4-498c-80e9-23ac64973f78'
  ],
  simple: `
    <h3>¿Qué es un tipo de dato?</h3>
    <p>Un <b>tipo de dato</b> es una "clase de objeto" que dice tres cosas: qué <b>valores</b> puede tomar, qué <b>operaciones</b> se pueden hacer con él y cómo se <b>representa internamente</b> en la máquina (al final, todo son bits 0 y 1; los lenguajes de alto nivel nos ahorran esos detalles).</p>
    <h3>¿Por qué necesitamos estructuras?</h3>
    <p>Con tipos simples (entero, real, carácter, booleano) una variable guarda <b>un solo valor</b>. ¿Cómo representás un estudiante con nombre, DNI, fecha de nacimiento y legajo? ¿O 100 estudiantes? Necesitas <b>estructuras de datos</b>: conjuntos de variables relacionadas, caracterizadas por su <b>organización</b> y sus <b>operaciones</b>.</p>
    <h3>Clasificación</h3>
    <ul>
      <li><b>Homogéneas:</b> todos los elementos del mismo tipo (ej.: arreglo).</li>
      <li><b>Heterogéneas:</b> elementos de tipos distintos (ej.: registro).</li>
      <li><b>Estáticas:</b> el tamaño se fija en compilación y no cambia (arreglo, registro, conjunto, archivo).</li>
      <li><b>Dinámicas:</b> el tamaño puede variar durante la ejecución (las veremos en el tema de punteros).</li>
    </ul>
    <h3>Las piezas de este tema</h3>
    <ul>
      <li><b>Registro:</b> una "caja con compartimentos" de distintos tipos: cada compartimento es un <b>campo</b>. Se accede con <code>variable.campo</code> ("calificar el campo").</li>
      <li><b>Subrango:</b> un pedazo de un tipo ordinal: <code>1..10</code>, <code>'a'..'z'</code>.</li>
      <li><b>Enumerado:</b> una lista de nombres que son los únicos valores posibles: <code>(lunes, martes, miércoles...)</code>.</li>
      <li><b>Conjunto:</b> colección de elementos de un mismo tipo base, sin repetidos, con operaciones matemáticas: unión <code>+</code>, intersección <code>*</code>, diferencia <code>-</code>, pertenencia <code>in</code>.</li>
      <li><b>Arreglo de registros:</b> la combinación estrella: una tabla donde cada fila es un registro (ej.: lista de autos con marca, modelo y precio).</li>
    </ul>`,
  tecnico: `
    <h3>Tipos de datos</h3>
    <p>Un tipo de dato se caracteriza por: un <b>rango de valores posibles</b>, un <b>conjunto de operaciones</b> realizables y su <b>representación interna</b>. Definir un tipo es definir la clase de valores y las operaciones sobre ellos. Pascal permite definir <b>tipos definidos por el usuario</b> en la sección <code>type</code>, y <b>tipos estructurados</b> que conjugan tipos simples en otros más complejos.</p>
    <h3>Estructuras de datos</h3>
    <p>Una estructura de datos es un <b>conjunto de variables (no necesariamente del mismo tipo) relacionadas entre sí</b>, caracterizado por su organización y sus operaciones. Clasificación:</p>
    <ul>
      <li>Por el tipo de sus componentes: <b>homogéneas</b> / <b>heterogéneas</b>.</li>
      <li>Por la memoria que ocupan durante la ejecución: <b>estáticas</b> (cantidad de elementos fija, definida en tiempo de compilación) / <b>dinámicas</b> (varía en ejecución). En Pascal las estáticas son: arreglos, registros, conjuntos y archivos.</li>
    </ul>
    <h3>Registros</h3>
    <p>Dato estructurado formado por elementos lógicamente relacionados, del mismo o distinto tipo, llamados <b>campos</b>. Un campo puede ser de un tipo estándar o de otro tipo registro previamente definido. El acceso a un campo exige <b>calificarlo</b>: <code>nombre_variable_registro.nombre_campo</code>.</p>
    <ul>
      <li><b>Anidamiento:</b> un campo puede ser otro registro; entonces se usa doble calificación: <code>registro.registroInterno.campo</code>.</li>
      <li><b>Operaciones:</b> sobre cada campo, las del tipo correspondiente. Sobre el registro completo solo la <b>asignación</b> (si son del mismo tipo registro). <b>No</b> se permiten comparaciones entre registros completos con operadores relacionales: la igualdad se evalúa campo a campo. Tampoco lectura/escritura del registro como un todo: se hace campo a campo.</li>
      <li><b>Sentencia <code>with</code>:</b> nombra el registro una vez y permite acceder a sus campos directamente dentro del bloque, evitando la calificación tediosa.</li>
    </ul>
    <h3>Subrango</h3>
    <p>Se define a partir de un <b>tipo ordinal</b> especificando dos valores constantes: límite inferior y superior. Es también ordinal y conserva el orden del tipo patrón. Ejemplos: <code>1..10</code>, <code>'F'..'I'</code>, <code>'a'..'z'</code>. Declaración: <code>type tSubrangoEj = -10..100;</code>. Es <b>compatible</b> con su tipo base (pertenece a él, limitado al rango). Sus operaciones y funciones predefinidas son las de su tipo base.</p>
    <h3>Enumerado</h3>
    <p>Conjunto de valores referenciados por <b>identificadores</b> (constantes simbólicas) que el programador lista en la declaración: <code>coloresPrimarios = (azul, rojo, verde)</code>. Pascal no permite que una constante aparezca en dos tipos enumerados distintos. Solo admite <b>asignación y comparación</b>; no hay E/S sobre valores enumerados (se usan por claridad del código). Funciones predefinidas: las ordinales <code>ord</code>, <code>succ</code>, <code>pred</code>.</p>
    <h3>Conjuntos</h3>
    <p>Dato estructurado cuyas variables almacenan una colección de elementos de un <b>tipo base ordinal de no más de 256 valores</b> (char, byte, enumerado). Nunca hay dos copias del mismo elemento. Se construyen con corchetes: <code>[3, 5, 6, 8]</code>, <code>[abril..julio]</code>, <code>[]</code> (vacío). Se suelen inicializar al conjunto vacío o universal. Dos conjuntos son compatibles si sus tipos base lo son. Operaciones en Pascal:</p>
    <table class="tabla">
      <tr><th>Operación</th><th>Operador</th><th>Resultado</th></tr>
      <tr><td>Unión</td><td>+</td><td>Conjunto</td></tr>
      <tr><td>Intersección</td><td>*</td><td>Conjunto</td></tr>
      <tr><td>Diferencia</td><td>-</td><td>Conjunto</td></tr>
      <tr><td>Pertenencia</td><td>in</td><td>Lógico (boolean)</td></tr>
    </table>
    <h3>Composición de estructuras</h3>
    <p>Los elementos de un arreglo pueden ser de cualquier tipo, por lo que existen <b>arreglos de registros</b>: en vez de persona1, persona2... persona5, se declara un arreglo de 5 elementos de tipo registro. Además, los registros pueden ser <b>parámetros</b> de subprogramas (por valor o por referencia), y una función puede <b>devolver una estructura</b> como resultado — importante al codificar funciones que almacenan datos en una estructura.</p>`,
  seudocodigo: `
    <h3>Declaración y uso de un registro</h3>
    <pre>tipo
  registro: tEstudiante
    cadena:   nombre
    entero:   dni
    real:     promedio
  fin_registro

var
  tEstudiante: unEstudiante

inicio
  unEstudiante.nombre := "Ana"
  unEstudiante.dni := 34000111
  escribir(unEstudiante.promedio)   // acceso calificado: variable.campo
fin</pre>
    <h3>Registro anidado</h3>
    <pre>tipo
  registro: tFecha
    entero: dia, mes, anio
  fin_registro
  registro: tPersona
    cadena:  nombre
    tFecha:  nacimiento     // un campo es otro registro
  fin_registro

inicio
  persona.nacimiento.anio := 2003   // doble calificación
fin</pre>
    <h3>Conjuntos en acción</h3>
    <pre>tipo
  enumerado: tMes = (enero, febrero, ..., diciembre)
  conjunto:  tMeses de tMes

var tMeses: periodo, cuatrimestre

inicio
  periodo := []                 // conjunto vacío
  cuatrimestre := [abril..julio]
  si 5 in cuatrimestre entonces // pertenencia: devuelve booleano
     escribir("es un mes del cuatrimestre")
  fin_si
fin</pre>
    <h3>Arreglo de registros: la estructura típica del parcial</h3>
    <pre>tipo
  registro: tAuto
    cadena: marca, modelo, color
    entero: anio, cantPuertas
    real:   precio
  fin_registro
  arreglo[1..100] de tAuto: tConcesionaria

var tConcesionaria: agencia
var entero: tope

procedimiento cargarAuto(var a: tConcesionaria; var tope: entero)
inicio
  tope := tope + 1
  leer(a[tope].marca, a[tope].modelo, a[tope].precio)
fin</pre>
    <p class="nota">El <b>var</b> (paso por referencia) en el arreglo es clave: si no, el procedimiento llenaría una <b>copia</b> y los datos se perderían al volver al programa principal.</p>`,
  preguntas: [
    { q: '¿Qué caracteriza a un tipo de dato?', a: 'Tres cosas: un rango de valores posibles, un conjunto de operaciones realizables sobre ese tipo y su representación interna.' },
    { q: 'Diferencia entre estructuras homogéneas y heterogéneas; estáticas y dinámicas.', a: 'Homogéneas: todos los componentes del mismo tipo. Heterogéneas: de distinto tipo. Estáticas: la cantidad de elementos y memoria es fija (definida en compilación). Dinámicas: varían durante la ejecución.' },
    { q: '¿Qué es un registro y qué significa calificar un campo?', a: 'Estructura heterogénea formada por campos lógicamente relacionados. Calificar un campo es acceder a él indicando registro y campo: variable_registro.nombre_campo (con punto).' },
    { q: '¿Qué operaciones se pueden hacer sobre un registro COMPLETO?', a: 'Solo la asignación, si ambas variables son del mismo tipo registro. NO se pueden comparar registros completos con operadores relacionales (la igualdad se evalúa campo a campo) ni leerlos/escribirlos como un todo (se hace campo a campo).' },
    { q: '¿Para qué sirve la sentencia with?', a: 'Para nombrar el registro una sola vez y acceder a sus campos directamente dentro del bloque, evitando repetir la calificación completa en cada acceso.' },
    { q: 'Defina subrango y enumerado.', a: 'Subrango: subconjunto de un tipo ordinal definido por un límite inferior y superior (ej. 1..10); hereda las operaciones de su tipo base. Enumerado: lista de valores identificados por constantes simbólicas (ej. (lunes, martes)); solo admite asignación y comparación, con las funciones ord, succ y pred.' },
    { q: '¿Cuál es el límite de un conjunto en Pascal y qué operaciones admite?', a: 'El tipo base debe ser ordinal de no más de 256 valores. Operaciones: unión (+), intersección (*), diferencia (-), pertenencia (in, devuelve boolean) y asignación.' },
    { q: '¿Qué es un arreglo de registros y por qué es útil?', a: 'Un arreglo cuyos elementos son registros. Permite manejar colecciones de entidades complejas (ej. 100 autos) con una sola estructura e índice, en lugar de muchas variables registro sueltas.' },
    { q: '¿Puede una función devolver una estructura?', a: 'Sí, en Pascal una función puede devolver registros/estructuras como resultado, lo que es útil cuando se codifica una función que almacena datos en una estructura.' }
  ],
  actividades: [
    { t: 'Defina el tipo registro tAutomovil (marca, modelo, color, cantidad de puertas, año, precio) y un arreglo de 100 automóviles. Escriba el procedimiento cargarAuto.', a: 'type tAutomovil = record marca, modelo, color: string; cantPuertas, anio: integer; precio: real; end;  tConcesionaria = array[1..100] of tAutomovil;  procedure cargarAuto(var a: tConcesionaria; var tope: integer); begin tope := tope + 1; with a[tope] do begin writeln("Marca:"); readln(marca); ... end; end;' },
    { t: '¿Es válido escribir "si auto1 = auto2 entonces..."? Justifique.', a: 'No. Los registros completos no se pueden comparar con operadores relacionales. Hay que comparar campo a campo: (auto1.marca = auto2.marca) and (auto1.anio = auto2.anio) and ...' },
    { t: 'Dados los conjuntos A := [1..5] y B := [3..8], calcule A+B, A*B, A-B e indique el valor de verdad de "4 in B".', a: 'A+B = [1..8]. A*B = [3..5]. A-B = [1..2]. "4 in B" es TRUE (4 está en [3..8]).' },
    { t: 'Con el tipo enumerado diasSemana = (lunes..viernes), ¿qué devuelve succ(lunes)? ¿y ord(viernes) si empieza en 0?', a: 'succ(lunes) devuelve martes (el siguiente de la lista). ord(viernes) devuelve 4 (posición de lunes=0 a viernes=4).' }
  ]
});
