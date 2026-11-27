/* ---------- TEMA 3: TIPOS DINÁMICOS DE DATOS ---------- */
TOPICS.push({
  id: 'punteros',
  icon: '👉',
  title: 'Tipos Dinámicos de Datos (Punteros)',
  resumen: 'Punteros o referencias, new y dispose, nil, variables dinámicas, punteros a estructuras. Base de las listas enlazadas.',
  slides: [
    'https://pitch.com/v/programacin-i---punteros-b6t963/386fd16d-42fa-4034-b8d2-29ca7b71d6e2',
    'https://pitch.com/v/programacin-i---punteros-b6t963/73166fc1-5065-40fa-9160-18bd02196c67',
    'https://pitch.com/v/programacin-i---punteros-b6t963/59299f52-ce9b-41c9-adca-9eabd19b501d',
    'https://pitch.com/v/programacin-i---punteros-b6t963/68831054-6424-4c0b-8e6d-2cd2aa5dd896',
    'https://pitch.com/v/programacin-i---punteros-b6t963/b41272fa-535e-47d2-b256c-36f12b26fee',
    'https://pitch.com/v/programacin-i---punteros-b6t963/206ffe85-13f6-4378-95d3-aa329f381e0d',
    'https://pitch.com/v/programacin-i---punteros-b6t963/fbd81ee7-68b4-43e4-87b6-c13f2b60f3e1',
    'https://pitch.com/v/programacin-i---punteros-b6t963/479ede8c-599a-4ce2-b286-71b9796cb68b',
    'https://pitch.com/v/programacin-i---punteros-b6t963/54966b52-318c-44fc-862c-3a88948becd1',
    'https://pitch.com/v/programacin-i---punteros-b6t963/0bcb2433-1bca-403f-8faf-7a91d33f4907',
    'https://pitch.com/v/programacin-i---punteros-b6t963/5b400b69-3009-4684-8512-4e4fa87c341b',
    'https://pitch.com/v/programacin-i---punteros-b6t963/18a6e8fc-0bcf-4fdc-8546-119084e035c3',
    'https://pitch.com/v/programacin-i---punteros-b6t963/5385c71e-26ec-45c6-a073-7339c8bc41ff',
    'https://pitch.com/v/programacin-i---punteros-b6t963/3baf0a27-4492-4a8d-a909-376c77b980f4',
    'https://pitch.com/v/programacin-i---punteros-b6t963/a8fa8eb6-6540-477d-abc0-ab23e0ceef19',
    'https://pitch.com/v/programacin-i---punteros-b6t963/773cc030-7cce-42e0-965f-10741189c35e',
    'https://pitch.com/v/programacin-i---punteros-b6t963/b1257c2e-0f2a-4c63-a3e6-c9408dcd0ea6',
    'https://pitch.com/v/programacin-i---punteros-b6t963/19b3a8a8-192d-474b-8b41-c7a79470bd7d',
    'https://pitch.com/v/programacin-i---punteros-b6t963/535fc59b-ad22-43cd-aa50-576359792fb8',
    'https://pitch.com/v/programacin-i---punteros-b6t963/b6dabd5b-e27d-4b96-981a-b6c86a6feb4a',
    'https://pitch.com/v/programacin-i---punteros-b6t963/a0b6ddc9-7c52-4d01-b415-3475ea06505f',
    'https://pitch.com/v/programacin-i---punteros-b6t963/66dc51b6-459d-4678-be6b-98d56c392c57',
    'https://pitch.com/v/programacin-i---punteros-b6t963/694e5fa0-e579-430d-bffe-c395782526b0',
    'https://pitch.com/v/programacin-i---punteros-b6t963/1495075a-279b-45ab-b4e1-1760fb38995a',
    'https://pitch.com/v/programacin-i---punteros-b6t963/52dd06b9-4d1e-4d73-8eee-2cd73e7392fc'
  ],
  simple: `
    <h3>El problema</h3>
    <p>Las estructuras estáticas (arreglos, registros) tienen <b>tamaño fijo</b>: lo decidís al escribir el programa y no puede cambiar mientras corre. Pero muchos problemas reales necesitan estructuras que <b>crecen y se encogen</b> durante la ejecución.</p>
    <h3>La solución: punteros</h3>
    <p>Un <b>puntero</b> es una variable especial cuyo valor es la <b>dirección de memoria</b> donde vive otro dato. Es como un papelito con una dirección escrita: el papel no es la casa, pero te dice dónde está.</p>
    <p>El dato apuntado es una <b>variable dinámica</b>: se crea cuando la necesitás (pidiendo memoria) y se destruye cuando ya no sirve (liberando memoria).</p>
    <h3>Las tres operaciones que tenés que saber explicar</h3>
    <ul>
      <li><b>new(p):</b> pide memoria para un dato nuevo, y hace que p apunte a él.</li>
      <li><b>dispose(p):</b> libera esa memoria y deja indefinido el valor del puntero.</li>
      <li><b>nil:</b> valor especial que significa "este puntero no apunta a nada". Sirve para todos los tipos de punteros y es la marca del final de las listas.</li>
    </ul>
    <h3>Puntero ≠ dato apuntado</h3>
    <p>Son <b>dos variables distintas</b>: <code>p</code> es la dirección; <code>p^</code> (con el circunflejo) es el contenido de la celda apuntada. Si p vale 5 y hacés <code>p^ := 10</code>, cambiás el dato apuntado, no el puntero.</p>
    <h3>Reglas para el final</h3>
    <ul>
      <li>Un puntero solo puede apuntar a objetos <b>del tipo para el que fue declarado</b> (está "ligado" a su tipo).</li>
      <li>Entre punteros solo se permite <b>asignación y comparación de igualdad</b>. No se puede leer/escribir un puntero por teclado.</li>
      <li>El operador <b>@</b> obtiene la dirección de una variable ya declarada.</li>
    </ul>`,
  tecnico: `
    <h3>Estructuras dinámicas</h3>
    <p>Las estructuras fundamentales (array, registro, conjunto) tienen cardinalidad finita y su campo de valores y representación en memoria quedan fijados para toda la existencia del programa: son <b>estáticas</b>. Los problemas del mundo real requieren estructuras que <b>cambian durante la ejecución</b>: las <b>estructuras dinámicas</b>. No es posible asignar una cantidad fija de memoria para una estructura definida recursivamente; la solución es la <b>asignación dinámica de memoria</b>: asignar memoria para los componentes individuales a medida que se crean en ejecución. El compilador solo asigna memoria fija para mantener la <b>dirección</b> del componente asignado, no el componente en sí.</p>
    <p>Esto exige una distinción notacional entre <b>datos y referencias a datos</b>, y tipos de datos cuyos valores sean <b>punteros</b> a otros datos.</p>
    <h3>Definición de puntero</h3>
    <p>Un <b>puntero</b> es una variable que señala la posición de memoria en que se encuentra otro dato, almacenando como valor la <b>dirección</b> de ese dato. Tiene dos componentes: la dirección a la que apunta (contenido del puntero) y el elemento referido (contenido de la celda apuntada). La variable puntero y la variable apuntada son <b>variables distintas</b> con valores distintos.</p>
    <p>Declaración: primero se define el tipo del dato apuntado y luego la variable puntero. El tipo puntero es un <b>tipo simple</b>; el circunflejo <code>^</code> indica puntero:</p>
    <pre>type
  tApuntChar = ^char;      {Tp = ↑T : se lee "puntero a"}
  ptrcelda = ^celda;       {puntero a un registro}
var
  apCar: tApuntChar;</pre>
    <p>El tipo Tp queda <b>ligado</b> a T: un puntero solo señala objetos de un mismo tipo. Esta ligadura distingue a los punteros de alto nivel de las direcciones de ensamblador y mejora la <b>seguridad</b> mediante redundancia notacional. Una variable puntero ocupa una <b>cantidad de memoria fija</b>, independiente del tipo apuntado. El dato apuntado se denota <code>apCar^</code> y su tipo es char.</p>
    <h3>Generación y destrucción de variables dinámicas</h3>
    <p>Los valores de tipo puntero se generan al asignar memoria dinámicamente, siempre de forma <b>explícita</b>. El procedimiento intrínseco <code>new(p)</code>:</p>
    <ul>
      <li>crea (asigna memoria para) una variable del tipo T,</li>
      <li>genera un puntero que la referencia y lo asigna a p.</li>
    </ul>
    <p>El procedimiento estándar <code>dispose(p)</code>: libera la memoria asociada a la variable referida (dejándola disponible) y <b>deja indefinido el valor del puntero</b>. Una variable dinámica se crea cuando es necesaria y se destruye una vez cumplido su cometido.</p>
    <h3>Restricciones y operaciones</h3>
    <ul>
      <li>Valores iniciales de las variables puntero: <b>indefinidos</b>.</li>
      <li>El valor almacenado es una dirección de memoria: dependiente de la arquitectura.</li>
      <li>No es posible leer/escribir punteros por teclado.</li>
      <li>Única operación de comparación permitida: la <b>igualdad</b> (y asignación). Operador unario <b>@</b>: obtiene la dirección de una variable de programa, permitiendo apuntar a ella sin invocar new.</li>
      <li><b>nil:</b> constante predefinida, común a cualquier tipo de puntero, indica que el puntero está anulado.</li>
      <li>Las operaciones válidas sobre el <b>dato apuntado</b> (p^) dependen de su tipo: asignación, lectura, escritura, etc.</li>
    </ul>
    <h3>Punteros a estructuras y arreglos</h3>
    <p>Como los punteros son objetos de tipo simple, permiten: asignar objetos no simples en un solo paso, y definir funciones cuyo resultado no es simple. Con estructuras muy grandes, copiarlas es costoso en memoria: se manejan mediante punteros a registros o a arreglos:</p>
    <pre>type
  tPunto = record x, y: real; end;
  tApPunto = ^tPunto;
var
  origen: tPunto; pDestino: tApPunto;
begin
  origen.x := 7;    origen.y := 8.5;
  new(pDestino);
  pDestino^.x := 8; pDestino^.y := 18.4;
end;</pre>`,
  seudocodigo: `
    <h3>Ciclo de vida de una variable dinámica</h3>
    <pre>tipo
  puntero a entero: tApEnt

var tApEnt: p

inicio
  p := indefinido         // declarado pero sin valor
  new(p)                  // pide memoria; p apunta a un entero nuevo
  p^ := 42                // p^ es el DATO apuntado
  escribir(p^)            // imprime 42
  dispose(p)              // libera la memoria; p queda indefinido
fin</pre>
    <h3>Puntero vs. dato apuntado</h3>
    <pre>var tApEnt: p, q
inicio
  new(p); p^ := 5
  q := p          // COPIA LA DIRECCIÓN: ambos apuntan al mismo dato
  q^ := 99
  escribir(p^)    // imprime 99 ¡porque es la misma celda!

  new(q); q^ := 5
  si p = q entonces ...   // FALSO: compara direcciones, no contenidos
  si p^ = q^ entonces ... // VERDADERO: compara los datos apuntados
fin</pre>
    <h3>nil: el final de una estructura</h3>
    <pre>var tApNodo: primero
inicio
  primero := nil            // estructura vacía

  new(p); p^.dato := 7; p^.sgte := nil
  primero := p              // ahora hay un nodo

  mientras primero <> nil hacer    // recorrido seguro
    escribir(primero^.dato)
    primero := primero^.sgte
  fin_mientras
fin</pre>
    <p class="nota">nil es la "pared del fondo" de toda estructura enlazada: todo recorrido termina cuando llega a nil. Si un puntero apunta a memoria ya liberada (puntero colgante), acceder a p^ es un error grave.</p>`,
  preguntas: [
    { q: '¿Qué es un puntero?', a: 'Una variable que sirve para señalar la posición de memoria en que se encuentra otro dato, almacenando como valor la dirección de ese dato.' },
    { q: '¿Por qué se necesitan estructuras dinámicas si ya existen los arreglos?', a: 'Porque las estructuras estáticas tienen cardinalidad fija fijada en compilación. Muchos problemas requieren estructuras que cambian de tamaño durante la ejecución; eso exige asignación dinámica de memoria (asignar memoria a medida que los componentes se crean en ejecución).' },
    { q: 'Diferencia entre p y p^.', a: 'p es la variable puntero (su valor es una dirección de memoria). p^ es el dato apuntado (el contenido de la celda cuya dirección está en p). Son dos variables distintas con valores distintos.' },
    { q: '¿Qué hace new(p) y qué hace dispose(p)?', a: 'new(p): crea una variable del tipo apuntado (asigna memoria), genera un puntero a ella y lo asigna a p. dispose(p): libera la memoria de la variable referida y deja indefinido el valor del puntero.' },
    { q: '¿Qué es nil?', a: 'Constante predefinida común a cualquier tipo de puntero que indica que el puntero está anulado (no apunta a ningún dato).' },
    { q: '¿Qué operaciones están permitidas entre punteros?', a: 'Asignación y comparación por igualdad (también con nil). No se permiten leer/escribir punteros por teclado. El operador @ obtiene la dirección de una variable.' },
    { q: '¿Qué significa que un puntero está "ligado" a su tipo?', a: 'Que solo puede señalar objetos del tipo establecido en su declaración. Esto mantiene la consistencia del sistema de tipos y permite al compilador saber cuánta memoria reservar o liberar. Se lee Tp = ↑T como "puntero a T".' },
    { q: '¿Por qué usar punteros a registros o arreglos grandes?', a: 'Porque copiar o asignar estructuras muy grandes es costoso en memoria. Con un puntero se asignan objetos no simples en un solo paso y se puede definir funciones cuyo resultado no es simple.' },
    { q: '¿Qué pasa con el dato apuntado cuando termina la función que creó el puntero?', a: 'La variable puntero (local) desaparece, pero la variable DINÁMICA creada con new sigue existiendo en memoria; sigue siendo accesible si su dirección fue devuelta o guardada. Las variables dinámicas no viven en el frame de la función.' }
  ],
  actividades: [
    { t: 'Declare en Pascal un puntero a entero, cree la variable dinámica, asígnele el valor 25, muéstrela y libere la memoria.', a: 'type tApEnt = ^integer; var p: tApEnt; begin new(p); p^ := 25; writeln(p^); dispose(p); end;' },
    { t: 'Trace: new(p); p^:=5; q:=p; q^:=99; writeln(p^). ¿Qué imprime y por qué?', a: 'Imprime 99. La asignación q:=p copia la DIRECCIÓN, no el contenido: p y q apuntan a la misma celda dinámica, así que modificar q^ modifica el único dato que ambos ven.' },
    { t: '¿Cuál es el error del siguiente código? new(p); dispose(p); p^ := 3;', a: 'Acceso a un puntero colgante: después de dispose(p) la memoria fue liberada y el valor del puntero quedó indefinido. Asignar p^ es un error (acceder a memoria no válida).' },
    { t: 'Explique por qué esta comparación no dice si dos pilas tienen los mismos elementos: "si p1 = p2 entonces...".', a: 'Porque p1 y p2 son punteros: la comparación de igualdad compara direcciones de memoria, no contenidos. Devuelve verdadero solo si ambas variables apuntan a la MISMA estructura, no a estructuras iguales.' }
  ]
});

/* ---------- TEMA 4: RECURSIVIDAD ---------- */
TOPICS.push({
  id: 'recursividad',
  icon: '🌀',
  title: 'Recursividad',
  resumen: 'Subprogramas que se llaman a sí mismos: caso base, caso general, recursión directa e indirecta, recursión vs. iteración y la pila de activación.',
  slides: [
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/bd37e472-e740-48fd-bb8f-632cc5f86cd7',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/ed892826-f1d4-496d-95ba-05781a2aae02',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/00576814-cb81-4df0-af82-57eb0ff2ade0',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/2e2a09d3-36af-44a5-82f5-a150096309f0',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/e93e4a5b-bdd5-4064-aa42-dca4c62118fd',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/825604ee-a78d-4e34-9432-1f959cafdbae',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/fe4e03da-8c6c-45f1-9703-4086f20f548a',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/1c1344a4-1112-417d-beaf-3d9c9a8e445c',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/28a01f2a-d1b5-451e-b591-93d0e298d813',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/00e464d2-b75d-4f21-8dbc-75f8897f44e7',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/a84ea4cc-35f8-497f-891e-cda43169f8c6',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/78dba5c8-3835-4338-8850-2376d0b67835',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/2544fa9d-c410-4436-ad31-b9cb22b9a8c9',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/a7791deb-d575-41b9-a2f1-bfbeef73761f',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/0eadcdbc-5b26-43ef-8816-49616452f291',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/7a95ac72-6a2c-4cac-b812-9e6bb1abddbd',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/7f7c3837-83b3-436f-85ab-0eb7621a4c56',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/78eab368-d1ca-4b50-93f4-ac99e4005b73',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/7635617e-ded0-4709-b6d2-e9178edf3279',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/7e3c3ab0-56aa-4c32-8387-104606e08a97',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/0b6adf07-70c6-4d9f-9191-09604192ff82',
    'https://pitch.com/v/programacin-i---recursividad-kg3ski/438e8f06-d391-45f0-b31e-61ee24c477f1'
  ],
  simple: `
    <h3>La idea en una frase</h3>
    <p>La <b>recursividad</b> es cuando una función se <b>llama a sí misma</b> para resolver una versión más chica del mismo problema, hasta llegar a un caso tan simple que la respuesta se conoce de memoria.</p>
    <h3>Las dos piezas que NUNCA pueden faltar</h3>
    <ul>
      <li><b>Caso base:</b> el caso tan simple que se resuelve sin volver a llamarse (ej.: factorial de 1 es 1). Si falta o nunca se alcanza → bucle infinito.</li>
      <li><b>Caso general:</b> resolver el problema usando una versión <b>más pequeña</b> de sí mismo (ej.: n! = n · (n-1)!).</li>
    </ul>
    <h3>El ejemplo estrella: el factorial</h3>
    <p>5! = 5 · 4! ; 4! = 4 · 3! ; ... hasta 1! = 1 (caso base). Después la solución "vuelve para atrás" multiplicando todo: primero se desarma el problema, luego se recompone la solución.</p>
    <h3>Recursión vs. iteración</h3>
    <ul>
      <li>La <b>iteración</b> repite con un bucle (while/for); la <b>recursión</b> repite llamando a la función muchas veces.</li>
      <li>La recursión consume <b>más tiempo y memoria</b> (cada llamada guarda datos en la pila). Si el problema tiene solución iterativa igual de fácil, <b>conviene la iterativa</b>.</li>
      <li>Se elige recursión cuando el problema <b>tiene naturaleza recursiva</b> (árboles, listas, Torres de Hanoi) y la solución resulta más clara.</li>
    </ul>
    <h3>¿Cómo funciona por dentro?</h3>
    <p>Cada llamada se <b>apila</b> en la <b>pila de activación</b>: cada llamada crea un "frame" con sus datos locales y se desapila cuando termina. Si la recursión nunca corta, la pila se llena → <b>desbordamiento (overflow)</b>.</p>
    <h3>El truco para verificar: las Tres Preguntas</h3>
    <ol>
      <li><b>Caso base:</b> ¿existe una salida no recursiva y funciona correctamente?</li>
      <li><b>Más pequeño:</b> ¿cada llamada se refiere a un caso más chico?</li>
      <li><b>Caso general:</b> ¿la solución es correcta en los casos no base?</li>
    </ol>`,
  tecnico: `
    <h3>Definición</h3>
    <p>La recursividad es una técnica de resolución que consiste en <b>reducir un problema complejo en subproblemas del mismo formato que el original</b>, cuya división repetida conduce a casos sencillos explícitamente resueltos (<b>condición de corte</b>); la posterior recomposición reconstruye la solución del problema inicial (Aho, 1988: herramienta que permite expresar la solución de problemas evolutivos, donde un módulo se invoca a sí mismo). Es propiedad de un subprograma por la cual puede <b>llamarse a sí mismo</b> con valores diferentes de parámetros.</p>
    <h3>Condiciones de un subprograma recursivo</h3>
    <ol>
      <li>Se llama a sí mismo.</li>
      <li>Tiene una o varias <b>condiciones de corte</b> que se alcanzan de forma segura para todo problema inicial admisible (si no, bucle infinito).</li>
      <li>En cada llamada hay una <b>reducción</b> del problema a uno de menor tamaño.</li>
    </ol>
    <h3>Método de las Tres Preguntas</h3>
    <ul>
      <li><b>Caso-Base:</b> ¿existe una salida no recursiva? ¿funciona correctamente para ella?</li>
      <li><b>Más-pequeño:</b> ¿cada llamada recursiva se refiere a un caso más pequeño del original?</li>
      <li><b>Caso-General:</b> ¿es correcta la solución en los casos no base?</li>
    </ul>
    <p>Relación con el <b>principio de inducción</b> matemática: suponer la propiedad para N-1 y demostrarla para N; verificar el caso N=1.</p>
    <h3>Esquema general</h3>
    <pre>si condición_de_terminación entonces
   acción final y terminar          {caso base}
sino
   acción que se acerca a la solución
   llamada recursiva                {caso general}</pre>
    <h3>Tipos</h3>
    <ul>
      <li><b>Directa:</b> el subprograma contiene una sentencia que se invoca a sí mismo.</li>
      <li><b>Indirecta:</b> f invoca a g, que (eventualmente, quizá a través de más funciones) vuelve a invocar a f.</li>
    </ul>
    <h3>Recursividad vs. Iteración</h3>
    <ul>
      <li>La iteración usa una estructura <b>repetitiva</b>; la recursión una estructura de <b>selección</b> con llamadas repetidas.</li>
      <li>Cada llamada recursiva implica tiempo suplementario (mecanismo de llamadas) y memoria extra (pila): puede ser cara en tiempo de procesador y espacio. Existe un límite de llamadas según la memoria: superarlo produce <b>overflow</b>.</li>
      <li><b>Recursión infinita:</b> cada llamada genera otra indefinidamente.</li>
      <li>Todo algoritmo recursivo puede transformarse en iterativo; a veces se necesitan estructuras alternativas (pilas) para guardar cálculos parciales.</li>
      <li>Se elige recursión cuando conduce a soluciones <b>más fáciles de leer y comprender</b>; se reemplaza por iteración cuando tiempo y memoria son decisivos, y especialmente cuando distintas llamadas repiten los mismos cálculos.</li>
    </ul>
    <h3>Pila de activación</h3>
    <p>Estructura con <b>tope y fondo</b>, cuyos elementos son "código más datos" y solo se extraen por el tope. Al iniciar el programa se crea la pila y se apila el <b>frame</b> del programa principal (datos declarados + contador de programa). Cada llamada a un procedimiento/función asigna un nuevo frame que permanece hasta terminar su ejecución; entonces se libera y el invocador retoma el control (está en el tope).</p>
    <pre>function factorial(num: integer): integer;
begin
  if num = 1 then
    factorial := 1                    { caso base: salida segura }
  else
    factorial := num * factorial(num-1);  { caso general: reduce n }
end;</pre>`,
  seudocodigo: `
    <h3>Factorial: la traza que tenés que saber dibujar</h3>
    <pre>funcion factorial(n: entero): entero
inicio
  si n = 1 entonces
     factorial := 1                    // CASO BASE
  sino
     factorial := n * factorial(n-1)   // CASO GENERAL (n-1: más pequeño)
  fin_si
fin</pre>
    <pre>LLAMADA factorial(4)
  4 * factorial(3)
        3 * factorial(2)
              2 * factorial(1)
                    1            ← caso base: corta el descenso
              2*1 = 2            ← recomposición (desapila)
        3*2 = 6
  4*6 = 24</pre>
    <p class="nota">Primero <b>desciende</b> apilando llamadas (frames en la pila de activación), luego <b>asciende</b> recomponiendo la solución al desapilar. Dibujá esto en el pizarrón del final.</p>
    <h3>Potencia recursiva (del práctico)</h3>
    <pre>funcion potencia(b, n: entero): entero
inicio
  si n = 0 entonces
     potencia := 1              // caso base: b⁰ = 1
  sino
     potencia := b * potencia(b, n-1)   // caso general: b·bⁿ⁻¹
  fin_si
fin</pre>
    <h3>Fibonacci: el contraejemplo de eficiencia</h3>
    <pre>funcion fib(n: entero): entero
inicio
  si n &lt;= 2 entonces fib := 1
  sino fib := fib(n-1) + fib(n-2)
  fin_si
fin
// fib(5) recalcula fib(3) dos veces, fib(2) tres veces...
// llamadas repetidas con los mismos cálculos → mejor iterativo</pre>`,
  preguntas: [
    { q: 'Defina recursividad.', a: 'Técnica de resolución que reduce un problema en subproblemas del mismo formato que el original, cuya división repetida conduce a casos sencillos con solución conocida (condición de corte); la recomposición reconstruye la solución. Propiedad de un subprograma de poder llamarse a sí mismo con distintos valores de parámetros.' },
    { q: '¿Qué tres condiciones cumple un subprograma recursivo?', a: '1) Se llama a sí mismo; 2) tiene condiciones de corte que se alcanzan de forma segura; 3) cada llamada reduce el problema a uno de menor tamaño.' },
    { q: '¿Qué es la condición de corte y qué pasa si no se alcanza?', a: 'El caso sencillo con solución conocida que detiene las llamadas. Si no se alcanza, el subprograma cae en recursión infinita (bucle infinito) y la pila puede desbordar (overflow).' },
    { q: 'Recursión directa vs. indirecta.', a: 'Directa: la función contiene una sentencia que se invoca a sí misma. Indirecta: f invoca a g, que eventualmente vuelve a invocar a f (a través de una o más funciones).' },
    { q: 'Compare recursión e iteración (estructuras de control, costos).', a: 'Iteración usa estructura repetitiva; recursión usa estructura de selección con llamadas repetidas. La recursión consume tiempo extra (mecanismo de llamada) y memoria extra (pila de activación), con límite según la memoria (overflow). Toda función recursiva puede transformarse en iterativa (a veces usando pilas).' },
    { q: '¿Cuándo conviene usar recursión?', a: 'Cuando conduce a soluciones mucho más fáciles de leer y comprender, y en problemas con naturaleza recursiva (listas, árboles). Conviene la iteración cuando el consumo de tiempo y memoria es decisivo o cuando distintas llamadas repiten los mismos cálculos.' },
    { q: 'Explique la pila de activación.', a: 'Estructura LIFO con tope y fondo; cada elemento (frame) contiene código más datos. Al iniciar el programa se apila el frame del principal (datos locales + contador de programa). Cada llamada apila un nuevo frame que se libera al terminar; el invocador retoma el control desde el tope.' },
    { q: 'Enuncie el Método de las Tres Preguntas.', a: '1) Caso-Base: ¿existe salida no recursiva y funciona? 2) Más-pequeño: ¿cada llamada es un caso más pequeño? 3) Caso-General: ¿es correcta la solución en los casos no base? Su filosofía es la del principio de inducción matemática.' }
  ],
  actividades: [
    { t: 'Trace factorial(4) mostrando el estado de la pila de activación.', a: 'Se apilan frames: factorial(4)→factorial(3)→factorial(2)→factorial(1). El último alcanza el caso base y devuelve 1; al desapilar: 2*1=2, 3*2=6, 4*6=24. La pila llega a su máximo (4 frames) justo antes del caso base.' },
    { t: 'Escriba la función recursiva potencia(b,n) con b⁰=1 y bⁿ=b·bⁿ⁻¹.', a: 'function potencia(b, n: integer): integer; begin if n = 0 then potencia := 1 else potencia := b * potencia(b, n-1); end;' },
    { t: 'Verifique con las Tres Preguntas el algoritmo de suma de los primeros n naturales.', a: '1) Caso base: n=0 (o 1) devuelve 0 (o 1), sin recursión — existe y funciona. 2) Cada llamada usa n-1: más pequeño. 3) Caso general: n + suma(n-1) es correcto si suma(n-1) lo es. Pasa las tres preguntas.' },
    { t: '¿Por qué Fibonacci recursivo es ineficiente? ¿Cómo lo resolvería mejor?', a: 'Porque produce llamadas repetidas que recalculan los mismos valores (fib(n-2) se recalcula dentro de fib(n-1) y de fib(n)). Es el caso donde "distintas llamadas recursivas producen los mismos cálculos": conviene transformarlo en iterativo (o memorizar resultados).' }
  ]
});

/* ---------- TEMA 5: ORDENACIÓN Y BÚSQUEDA ---------- */
TOPICS.push({
  id: 'ordenacion',
  icon: '🔀',
  title: 'Ordenación y Búsqueda',
  resumen: 'Métodos directos (inserción, selección, burbuja) e indirectos (Shell, QuickSort); búsqueda secuencial y binaria; eficiencia y estabilidad.',
  slides: [
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/d088f42f-5e4e-441f-bd19-f3f246d2c958',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/601ababc-0dd6-4f4b-8472-348b0226a073',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/fcb4b11e-9d30-44f2-84f7-55f060804229',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/592d9b34-f7a2-44be-9a80-6e77fd327b1c',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/3abd58e0-e895-4548-9c5c-26546c7cdfd2',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/0a7dd55e-1c11-4512-a3b8-ea99c1e88319',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/a4693382-9f12-4e79-a550-d8c03e0449a7',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/ec10fa0e-a759-4e0b-94b4-bfe7a98b8bed',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/ca066b02-4260-4d72-b4a5-6a13d76d8dd1',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/339d7254-b76c-4016-9070-fd76f9f3a282',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/9ad4a268-7dc8-419a-961a-ad107e02b00f',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/8f22389a-c8c5-4b5b-b36b-fa33786b21eb',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/665f420c-9d77-413e-8ffd-76a6f47104cf',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/75c624d7-6922-4aa0-849e-afa75b048e10',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/2e82ab81-ce42-4a49-83b4-6230e0bab2d4',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/96f43cdf-3c11-4763-8228-9205e6a88d8d',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/bbef187d-6d8c-4ce2-a9ac-91a76434c295',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/eb08072b-705f-4c15-bdae-42cb6b2ca1ef',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/a0d0e6c6-ec52-44e4-b950-73e28d3581b2',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/dc4f6687-5861-49d6-874d-01aaac2debb8',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/80ce9bbb-f5a0-4a0b-9f38-17614f61f99a',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/ff5f9277-56f5-4797-add3-1687d737e5dd',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/51320659-60b4-48f3-b6a3-4386d4ce09fa',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/ef11d4a7-fedb-4dee-83d8-dcd6809db68f',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/7a625c37-cfc3-49c0-9617-fda90e2109b0',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/326effd9-17df-4d55-884c-dd33cec7bc99',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/667d5fa9-e99c-4788-bf5e-1745e370d319',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/25baa2f8-13d2-4ef3-8500-805a298e1a3b',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/88b5e0f5-0a46-4fc0-8dc1-5485e574881c',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/042bbcdb-33bc-45ea-8032-817a4b0765ac',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/de77ab62-ee6f-41cf-a704-587dd68fc44f',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/6adbe269-a2c5-4c5b-8310-37130bc18a7f',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/456887e9-8f9b-4224-a764-f6020c1f152e',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/282b741c-f477-4a45-ac54-82b55b6f7327',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/60f3baf6-0600-4ae8-b109-cc0314a460a0',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/24839889-64e4-43bc-a52f-32ce1a9972d3',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/9cfc7dc6-3ea5-487d-8467-734eaf374307',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/f82a0549-1867-4b35-969b-2a23e638f942',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/32de38ab-ce54-4e66-b8b9-8c365b2be596',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/6d2bd2a0-58e8-41bb-92e3-f191f962036f',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/c422e307-3556-4f8e-af1f-cb32d18b823d',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/30e291ff-a1fb-4307-83ea-9f9b82a7245c',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/b6357096-a2ea-4806-997a-db5a0e946dda',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/901a7988-dd3b-4a35-97e6-d234d35d0550',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/d9751a4a-e433-4a35-97e6-d234d35d0550',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/f59b4ded-47f5-4599-82d9-9b6402d47618',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/66675cca-f14a-4eba-914d-5a59c87eebbe',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/f5b17a4d-6e37-43ae-af07-9f247838c9ab',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/9735e9b9-4195-4f98-8120-d7ed66b8b711',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/d79f4844-0f4c-4b15-af2c-764ac068996b',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/ab2a2868-c9a3-4d31-a7ca-9170af1ed73c',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/dba79511-7523-4f1f-a514-fb53234cd712',
    'https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/1127231d-d218-460d-bbc6-1e8d678d43ed'
  ],
  simple: `
    <h3>¿De qué va el tema?</h3>
    <p><b>Ordenar</b> es reorganizar un conjunto de datos según un determinado orden respecto de un campo, que se llama <b>clave</b> (ej.: una guía telefónica ordenada alfabéticamente por nombre). <b>Buscar</b> es localizar un elemento dentro de una estructura.</p>
    <h3>No existe "el mejor método"</h3>
    <p>Cada método tiene ventajas y desventajas según: la <b>estructura de los datos</b> (ordenación <b>interna</b>: cabe en memoria, ej. arrays; <b>externa</b>: datos en disco, ej. archivos), el <b>número de elementos</b> (métodos <b>directos</b>: trabajan sobre todos los elementos, buenos para n&lt;100; <b>indirectos</b>: dividen en grupos, mejores para n grande) y la <b>estabilidad</b> (un método es estable si no altera el orden relativo de los ítems con la misma clave).</p>
    <h3>Los tres métodos directos (los que tenés que trazar a mano)</h3>
    <ul>
      <li><b>Inserción directa:</b> como ordenar cartas en la mano: tomás el elemento siguiente y lo <b>insertás</b> en su lugar dentro de la parte ya ordenada, desplazando los mayores.</li>
      <li><b>Selección directa:</b> en cada pasada <b>buscás el menor</b> de la parte desordenada y lo intercambiás con el primero de esa parte. Cada pasada deja uno en su lugar final.</li>
      <li><b>Burbuja (intercambio directo):</b> comparás <b>pares de vecinos</b> y los intercambiás si están mal. En cada pasada, el más grande "sube como burbuja" hasta su posición.</li>
    </ul>
    <h3>Los dos métodos indirectos (mejoras)</h3>
    <ul>
      <li><b>Shell:</b> inserción directa pero comparando elementos separados por saltos (intervalos) cada vez más chicos, hasta llegar a saltos de 1. Mueve los elementos lejanos rápido.</li>
      <li><b>QuickSort:</b> el más rápido. Elige un <b>pivote</b>, deja a su izquierda los menores y a su derecha los mayores, y repite <b>recursivamente</b> en cada mitad.</li>
    </ul>
    <h3>Búsqueda</h3>
    <ul>
      <li><b>Secuencial o lineal:</b> recorrer elemento por elemento comparando con la clave. Funciona en cualquier lista, pero es lenta (lineal).</li>
      <li><b>Binaria o dicotómica:</b> "divide y vencerás": mirás el elemento central, decidís en qué mitad sigue el buscado, y repetís. Muy eficiente (logarítmica) pero <b>exige lista ordenada</b>.</li>
    </ul>`,
  tecnico: `
    <h3>Terminología</h3>
    <p>La ordenación dispone un conjunto de datos en un determinado orden respecto de uno de los campos: la <b>clave</b>. Una lista está ordenada de forma ascendente si <code>i &lt; j implica k[i] &lt;= k[j]</code>, y descendente en el caso inverso. Los objetos a ordenar son estructuras (items) con un miembro clave de tipo con relación de orden lineal: <code>item = record clave: integer; {otros miembros} end;</code>.</p>
    <h3>Clasificación de los métodos</h3>
    <ul>
      <li>Por la estructura: <b>ordenación interna</b> (elementos en memoria principal) / <b>externa</b> (en almacenamiento externo, ej. archivos).</li>
      <li>Por el número de elementos: <b>métodos directos</b> (trabajan sobre la totalidad de los elementos durante todo el proceso; eficientes con n &lt; 100) / <b>métodos indirectos</b> (dividen el total en grupos y procesan los grupos).</li>
      <li><b>Estabilidad:</b> un método es estable si el orden relativo de dos ítems con la misma clave no se altera. Es deseable cuando ya existen claves secundarias ordenadas.</li>
      <li><b>Método base — ordenación in situ:</b> las permutaciones deben realizarse utilizando el espacio del propio array (economía de memoria).</li>
      <li>Tres categorías según el método base: ordenación por <b>inserción</b>, por <b>selección</b> y por <b>intercambio</b>.</li>
    </ul>
    <h3>Análisis de algoritmos</h3>
    <p>La eficiencia se mide con el número <b>C de comparaciones</b> de claves y <b>M de movimientos</b> (transferencias), expresados en función de n. Tres casos: <b>peor</b> (ítems desordenados aleatoriamente), <b>mejor</b> (ya ordenados, no hay nada por hacer) y <b>promedio</b>.</p>
    <h3>Inserción directa</h3>
    <p>Similar a ordenar cartas: los ítems se dividen en una secuencia destino a1..a(i-1) (ordenada) y una secuencia origen ai..an. Con i=2 e incrementando: se toma xi, se compara con los precedentes aj; si xi &lt; aj se mueve aj a la derecha y se continúa hacia la izquierda; si no, se inserta xi. Dos condiciones de terminación: encontrar aj con clave menor, o alcanzar el extremo izquierdo. Peor caso: comparaciones y movimientos proporcionales a n²; mejor caso: una comparación por pasada y 2 movimientos fijos (ya está ordenado). Aprovecha bien los arreglos casi ordenados.</p>
    <pre>procedure Insercion(var a: vector; prim, ult: integer);
var i, j: cardinal; x: integer;
begin
  for i := prim+1 to ult do
  begin
    x := a[i];  j := i-1;
    while (j &gt;= prim) and (x &lt; a[j]) do
    begin a[j+1] := a[j]; dec(j); end;
    a[j+1] := x
  end
end;</pre>
    <h3>Selección directa</h3>
    <p>En cada pasada se selecciona el ítem de <b>clave mínima</b> entre los n-i+1 desordenados y se intercambia con el i-ésimo: n-1 pasadas colocan n ítems. Comparaciones: siempre (n-1)+(n-2)+...+1 = n(n-1)/2 (independiente del orden inicial). Movimientos: 3 por pasada → 3(n-1) fijos.</p>
    <h3>Intercambio directo (burbuja)</h3>
    <p>Se comparan pares de ítems adyacentes aj y aj-1 y se intercambian si están desordenados; en cada pasada un ítem queda en su posición (las "burbujas" ascienden según su peso). Peor caso: n(n-1)/2 comparaciones y 3n(n-1)/2 movimientos; mejor caso: 0 movimientos. Mejoras: controlar si hubo cambios en la pasada (si no hubo, terminar) y alternar la dirección de pasadas consecutivas.</p>
    <pre>procedure Burbuja(var A: TipoArray);
var i, j, temp: integer;
begin
  for i := N downto 2 do
    for j := 1 to i-1 do
      if A[j] &gt; A[j+1] then
      begin temp := A[j]; A[j] := A[j+1]; A[j+1] := temp; end
end;</pre>
    <h3>Método Shell</h3>
    <p>Inserción directa mejorada con <b>incrementos decrecientes</b>: ordena subgrupos de elementos separados K unidades (el intervalo); luego reduce K y repite; cuando K=1 se aplica inserción directa sobre todo el arreglo. Se parte del salto N/2 y se reduce a la mitad; es <b>imprescindible que el último incremento sea 1</b>. Los t incrementos h1..ht cumplen ht=1 y h(i+1) &lt; hi. Cada ordenación h-en-h es una inserción directa. Su análisis de eficiencia es un problema aún no resuelto.</p>
    <h3>QuickSort (C. A. Hoare)</h3>
    <p>El más eficiente y veloz de los métodos internos; mejora del intercambio directo. Los intercambios deben hacerse sobre <b>distancias largas</b> para ser efectivos. Algoritmo: elegir un <b>pivote</b>; reubicar el resto a cada lado (menores a la izquierda, mayores a la derecha); repetir recursivamente en cada sublista mientras tenga más de un elemento. La <b>elección del pivote</b> es clave (depende de cuán balanceadas queden las particiones):</p>
    <ul>
      <li>Primer elemento: bien con entrada aleatoria, muy deficiente si la entrada está (parcialmente) ordenada: O(n²).</li>
      <li>Pivote aleatorio: más seguro, pero generar buenos aleatorios es costoso.</li>
      <li><b>Mediana de 3</b> (primero, último, central): evita eficientemente el peor caso.</li>
    </ul>
    <p>Eficiencia logarítmica: el número de pasadas es del orden de <b>log n</b>.</p>
    <h3>Búsqueda</h3>
    <p>Operación que localiza un elemento dentro de una estructura. El array es de acceso directo (por implementación) y secuencial (por definición); de ahí los dos métodos: <b>lineal/secuencial</b> y <b>binaria/dicotómica</b>. Un tercero, la <b>búsqueda hash</b> (por conversión de claves), aplica a registros y archivos pero excede el curso.</p>
    <ul>
      <li><b>Secuencial:</b> recorrer comparando con la clave desde el primero hasta encontrarla o agotar la lista; devuelve la posición o el fracaso. Como la lista no está ordenada, hay igual probabilidad en cualquier posición: consumo excesivo de tiempo (lineal).</li>
      <li><b>Binaria:</b> "divide y vencerás": examina el elemento central; si no es el buscado, decide la mitad por comparación y repite sobre la sublista; termina cuando la sublista tiene longitud uno. Eficiente (orden <b>logarítmico</b>) pero <b>condición excluyente: la lista debe estar ordenada</b>, lo que a veces agrega el costo previo de ordenar.</li>
    </ul>`,
  seudocodigo: `
    <h3>Los tres métodos directos, lado a lado (trazá con 50, 20, 40, 80, 30)</h3>
    <pre>// INSERCIÓN: inserta cada elemento en la parte ya ordenada
para i := 2 hasta n hacer
  x := a[i]; j := i-1
  mientras j &gt;= 1 y x &lt; a[j] hacer
     a[j+1] := a[j]        // desplazar a la derecha
     j := j - 1
  fin_mientras
  a[j+1] := x              // insertar en su hueco
fin_para

// SELECCIÓN: busca el mínimo y lo intercambia con el primero libre
para i := 1 hasta n-1 hacer
  posMin := i
  para j := i+1 hasta n hacer
     si a[j] &lt; a[posMin] entonces posMin := j
  fin_para
  intercambiar a[i] y a[posMin]   // 3 movimientos por pasada
fin_para

// BURBUJA: compara vecinos y empuja el mayor hacia el final
para i := n hasta 2 hacer
  para j := 1 hasta i-1 hacer
     si a[j] &gt; a[j+1] entonces intercambiar a[j] y a[j+1]
  fin_para
fin_para</pre>
    <h3>QuickSort: el recursivo</h3>
    <pre>procedimiento quicksort(l, h: entero)
variables i, j, pivote, temp: entero
inicio
  si l &gt;= h entonces salir          // sublista de 1: caso base
  i := l; j := h
  pivote := a[(l+h) div 2]          // mediana de 3 simplificada
  mientras i &lt;= j hacer
     mientras a[i] &lt; pivote hacer i := i+1   // avanza los menores
     mientras a[j] &gt; pivote hacer j := j-1   // retrocede los mayores
     si i &lt;= j entonces
        intercambiar a[i], a[j]; i := i+1; j := j-1
     fin_si
  fin_mientras
  quicksort(l, j)      // recursión sobre la mitad izquierda
  quicksort(i, h)      // recursión sobre la mitad derecha
fin</pre>
    <h3>Búsqueda binaria</h3>
    <pre>funcion busquedaBinaria(v: arreglo; n, clave: entero): entero
variables inicio, fin, medio: entero
inicio
  inicio := 1; fin := n
  mientras inicio &lt;= fin hacer
     medio := (inicio + fin) div 2
     si v[medio] = clave entonces devolver medio      // encontrado
     si v[medio] &gt; clave entonces fin  := medio - 1   // mitad izquierda
     sino                          inicio := medio + 1 // mitad derecha
  fin_mientras
  devolver -1     // no estaba
fin</pre>
    <p class="nota">Clave del final: la binaria <b>solo funciona si el arreglo está ordenado</b>. En una lista sin ordenar, la única garantizada es la secuencial.</p>`,
  preguntas: [
    { q: 'Defina ordenación y clave.', a: 'Ordenar es reorganizar objetos en una secuencia especificada (disponer un conjunto de datos en un determinado orden respecto de un campo). La clave es el elemento/campo por el cual se ordena (o busca) el conjunto.' },
    { q: 'Clasifique los métodos de ordenación (estructura, número de elementos, método base).', a: 'Por estructura: interna (datos en memoria principal) / externa (en almacenamiento externo). Por número de elementos: directos (trabajan sobre la totalidad, n&lt;100) / indirectos (dividen en grupos). Por método base: inserción, selección, intercambio. Además: estabilidad y ordenación in situ.' },
    { q: '¿Qué es un método de ordenación estable?', a: 'Aquel en que el orden relativo de dos ítems con la misma clave no se altera por el proceso. Es deseable cuando los ítems ya están ordenados por claves secundarias.' },
    { q: '¿Cómo se mide la eficiencia de un método de ordenación?', a: 'Por el número C de comparaciones de claves y M de movimientos (transferencias) de ítems, en función de n. Se analizan tres casos: peor (aleatorio), mejor (ya ordenado) y promedio.' },
    { q: 'Describa el método de inserción directa y sus casos extremos.', a: 'Similar a ordenar cartas: cada elemento xi se inserta en su sitio en la secuencia destino ya ordenada, desplazando a la derecha los mayores. Peor caso: ~n² comparaciones y movimientos. Mejor caso (ya ordenado): una comparación por pasada y 2 movimientos fijos.' },
    { q: 'Describa selección directa y su particularidad de comparaciones.', a: 'En cada pasada se selecciona el mínimo de la parte desordenada y se intercambia con el i-ésimo; n-1 pasadas. Sus comparaciones son siempre n(n-1)/2, independientes del orden inicial; movimientos: 3(n-1) fijos.' },
    { q: 'Describa burbuja y sus mejoras.', a: 'Compara pares de ítems adyacentes y los intercambia si están desordenados; en cada pasada un ítem queda en su posición (la "burbuja" asciende). Mejoras: detectar una pasada sin intercambios para terminar, y alternar la dirección de las pasadas.' },
    { q: 'Explique el método Shell.', a: 'Inserción con incrementos decrecientes: ordena subgrupos separados K unidades, reduce K y repite; el último incremento debe ser 1 (inserción directa final). Sus análisis de eficiencia es un problema no resuelto.' },
    { q: 'Explique QuickSort y la importancia del pivote.', a: 'Elige un pivote, particiona (menores a izquierda, mayores a derecha) y repite recursivamente en cada sublista. El buen funcionamiento depende de particiones balanceadas: primer elemento (malo si está ordenado: O(n²)), pivote aleatorio (costoso), mediana de 3 (evita el peor caso eficientemente). Eficiencia logarítmica (log n pasadas).' },
    { q: 'Compare búsqueda secuencial y binaria.', a: 'Secuencial: recorre comparando elemento a elemento; funciona sin orden, eficiencia lineal. Binaria: divide y vencerás sobre el elemento central, eficiencia logarítmica; condición excluyente: la lista debe estar ordenada (a veces exige ordenar primero).' }
  ],
  actividades: [
    { t: 'Ordene 50, 20, 40, 80, 30 de menor a mayor mostrando el arreglo después de CADA pasada por inserción, selección y burbuja.', a: 'Inserción: [20 50 40 80 30] → [20 40 50 80 30] → [20 40 50 80 30] → [20 30 40 50 80]. Selección: [20 50 40 80 30] → [20 30 40 80 50] → [20 30 40 80 50] → [20 30 40 50 80]. Burbuja: [20 40 50 30 80] → [20 40 30 50 80] → [20 30 40 50 80] → [20 30 40 50 80]. Practicá las trazas completas paso a paso: es pregunta de examen típica.' },
    { t: 'Después de dos pasadas un arreglo quedó: ¿inserción, selección o burbuja? ¿Cómo lo distingue?', a: 'Claves para distinguir: en selección, tras la pasada i las primeras i posiciones son los i menores EN SU POSICIÓN FINAL. En burbuja, tras la pasada i las últimas i posiciones están finales. En inserción, las primeras i posiciones están ordenadas ENTRE SÍ pero pueden cambiar después. Comparar esas propiedades con el arreglo dado justifica la respuesta.' },
    { t: '¿Qué método hace mejor uso de un arreglo ya ordenado y para cuál el número de comparaciones es independiente del orden?', a: 'Inserción hace el mejor uso del orden existente (mejor caso: 1 comparación y 2 movimientos por pasada). En selección el número de comparaciones es independiente del orden: siempre n(n-1)/2.' },
    { t: 'Busque 23 en [4, 11, 23, 38, 45, 67, 89] con búsqueda binaria mostrando cada paso.', a: 'inicio=1, fin=7, medio=4 → v[4]=38 &gt; 23 → mitad izquierda. inicio=1, fin=3, medio=2 → v[2]=11 &lt; 23 → mitad derecha. inicio=3, fin=3, medio=3 → v[3]=23 = clave → posición 3. Tres comparaciones (la secuencial habría necesitado 3 también aquí, pero en promedio/peor caso la binaria gana: log2 n).' },
    { t: '¿Por qué elegir el primer elemento como pivote es mala idea si la entrada ya está ordenada?', a: 'Porque las particiones quedan totalmente desbalanceadas (todo a un lado del pivote), degenerando a O(n²), el peor caso. Por eso se prefiere mediana de 3.' }
  ]
});

/* ---------- TEMA 6: ARCHIVOS ---------- */
TOPICS.push({
  id: 'archivos',
  icon: '💾',
  title: 'Archivos',
  resumen: 'Almacenamiento externo, concepto de archivo, acceso secuencial y aleatorio, texto vs. binario, sintaxis en Pascal (assign, reset, rewrite, seek, EOF).',
  slides: [
    'https://pitch.com/v/programacin-i---archivos-inhbhc/be0cbde1-8ea0-4a3f-bda6-997ea3e3a080',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/878b15de-bdb7-4fc6-90c4-918a9c22bb83',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/cec35a18-4605-48af-be29-6c8fac9f8e59',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/040c0ca0-4427-45db-8ace-74d3738762d5',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/36d795e9-3283-409e-a987-f297bffd176a',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/7cb65b13-acf5-413c-80d0-ae4b0462cf17',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/635fdb7d-6a0a-4645-a8af-758e059bf074',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/8aa84bf2-9de1-4704-896b-84f9a0c08c2a',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/92266c75-a7d5-4a64-930e-8fd1a0097f85',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/46758f53-f4e9-42bd-8de0-592c3dfeb2b4',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/c871554a-b338-4213-99b6-2e2aa00e7725',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/c52e198f-d0d0-4454-b282-fc9878353508',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/5fb847ba-7be0-48eb-9c14-22dde96ce388',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/e0d43be7-613d-49ea-a3e5-f9cf4110b0e8',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/db517c06-587f-4ecb-9f68-43b14f51ffd3',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/d8c362ff-79c0-4129-836a-d0bf85c3ec5a',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/1159e03e-0460-4b87-955d-189aa769e19f',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/1aa5a2cc-5bc3-424a-8980-2a569c505d4c',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/c08b612f-3a72-4ff0-a76f-9ed0b2fdb464',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/91421ac4-f66f-443b-87f8-a2abb26c1f84',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/15b4eb7b-b27d-4add-8f04-8d10e1af3174',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/e187e467-bd32-4787-9e9a-4cb31dc0151a',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/4d68fdd0-02db-4767-b6dc-de060bc5f078',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/a159ac45-1109-4edc-9658-b9f5ca142bb4',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/8ca87d27-94da-4c5f-bc14-f1d260676513',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/428dc652-0438-4185-a525-bc35671db93a',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/599787a6-585a-4e16-b1c0-143e65127f18',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/fda61b1e-8caf-4b7c-a969-7646da294a9d',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/761fc86e-c923-481f-a7fa-88ae01882e05',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/670cbcb1-bf22-4fb8-b7f2-a9be296e3294',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/eea92c08-fb97-4377-ba9f-78b654ae63a3',
    'https://pitch.com/v/programacin-i---archivos-inhbhc/4075d311-1255-4e5c-8e1d-99f49c1a47f0'
  ],
  simple: `
    <h3>El problema</h3>
    <p>La memoria RAM es rapidísima pero <b>volátil</b>: cuando el programa termina o apagás la máquina, todo se pierde. Para guardar datos "para siempre" se usa el <b>almacenamiento secundario</b> (discos, pendrives, CD): más lento, pero permanente.</p>
    <h3>¿Qué es un archivo?</h3>
    <p>Un <b>archivo</b> es una estructura de datos que guarda en un dispositivo secundario una colección de elementos <b>todos del mismo tipo</b> (homogénea) y de tamaño <b>dinámico</b>: no se conoce en compilación y puede crecer casi sin límite. Se organiza como una secuencia de registros.</p>
    <h3>Dos formas de acceder</h3>
    <ul>
      <li><b>Secuencial:</b> como una cinta: para leer el registro n hay que pasar por los n-1 anteriores. Solo se escribe al final; solo se abre para lectura O escritura. Es el caso de los archivos de texto.</li>
      <li><b>Aleatorio o directo:</b> como un CD: se salta a cualquier registro por su posición, muy rápido. Es el caso típico de los archivos binarios de registros (bases de datos).</li>
    </ul>
    <h3>Texto vs. binario</h3>
    <ul>
      <li><b>Texto:</b> dividido en líneas con marca de fin de línea; todo se convierte de/hacia ASCII (más lento). El byte 0x1A marca fin de archivo.</li>
      <li><b>Binario:</b> se guarda la "imagen" del registro tal cual está en memoria (rápido), sin líneas ni conversiones. Para enteros, reales, imágenes: usar binario.</li>
    </ul>
    <h3>El ciclo de vida de un archivo en Pascal</h3>
    <ol>
      <li><b>Vincular</b> el archivo físico con un nombre lógico: <code>assignfile(fd, 'prueba.txt')</code>.</li>
      <li><b>Abrir</b>: <code>reset</code> (leer), <code>rewrite</code> (crear/escribir) o <code>append</code> (agregar al final).</li>
      <li><b>Leer/escribir</b>: <code>readln</code>/<code>writeln</code> (texto) o <code>read</code>/<code>write</code> (binario).</li>
      <li><b>Cerrar</b>: <code>CloseFile(fd)</code>.</li>
    </ol>`,
  tecnico: `
    <h3>Almacenamiento externo</h3>
    <p>Array, registro y conjunto tienen cardinalidad finita y son <b>estructuras internas</b> (memoria principal). La memoria es volátil aunque de acceso muy rápido; para guardar datos de forma permanente se recurre al <b>almacenamiento secundario</b> (discos rígidos, cintas, CD, pendrives), más lento. La RAM es ~100.000 veces más rápida que un disco: acceso en nanosegundos (10⁻⁹ s) vs. milisegundos (10⁻³ s).</p>
    <h3>Definición de archivo</h3>
    <p>Un <b>archivo</b> es una estructura de datos que guarda en un dispositivo de almacenamiento secundario una colección de elementos <b>todos del mismo tipo</b> (colección de registros semejantes). Es <b>homogénea</b> y <b>dinámica</b>: su cardinalidad es "potencialmente infinita", limitada solo por el medio físico. Por almacenarse como unidad en dispositivos externos se las denomina <b>estructuras externas</b>, organizadas como <b>secuencias de datos</b>.</p>
    <p>Pascal se apoya en el sistema operativo: el programa referencia el archivo físico mediante un <b>nombre lógico</b> (archivo lógico); antes de trabajar hay que <b>enlazar</b> archivo físico y lógico.</p>
    <h3>Clasificación de archivos (según Pascal)</h3>
    <ol>
      <li><b>Por el flujo de datos:</b> de entrada (se leen), de salida (se escriben), de entrada/salida.</li>
      <li><b>Por los valores permitidos por byte:</b> de <b>texto</b> (ciertos rangos; 0x1A marca fin de archivo; no se lee más allá) / <b>binarios</b> (todos los valores; el fin se detecta según el soporte/OS, generalmente guardando la longitud). Para enteros, reales o imágenes: binarios.</li>
      <li><b>Por el tipo de acceso:</b> <b>secuenciales</b> (imitan las cintas) / <b>de acceso aleatorio</b> (acceden a cualquier punto).</li>
      <li><b>Por la longitud de registro:</b> variable (cada byte o marca de fin, ej. retorno de línea en texto) / constante (registros de tamaño fijo, definidos con <code>record</code>) / mixtos.</li>
    </ol>
    <p>Combinaciones típicas: archivos secuenciales de texto de registro variable; archivos de acceso aleatorio binarios de registro constante (bases de datos).</p>
    <h3>Operaciones básicas</h3>
    <p>Vincular el archivo físico con el nombre lógico; abrir (lectura o escritura); cerrar; leer (inspeccionar la secuencia); escribir (construir/agregar/modificar la secuencia).</p>
    <h3>Archivos secuenciales</h3>
    <ul>
      <li>La escritura de nuevos datos siempre se hace <b>al final</b>.</li>
      <li>Para leer una zona anterior hay que reposicionar el puntero al principio y avanzar.</li>
      <li>Solo se abren para lectura <b>o</b> escritura, nunca ambos a la vez.</li>
    </ul>
    <p>Organización secuencial: sucesión de registros almacenados consecutivamente; para acceder al registro n es obligatorio pasar por los n-1 precedentes. Contienen un registro final con <b>marca de fin de archivo</b> (función <code>EOF</code>). Corresponde a los archivos de texto.</p>
    <h3>Archivos de acceso aleatorio (organización directa)</h3>
    <p>El orden físico no se corresponde con el lógico: los datos se acceden <b>directamente por su posición relativa</b>. Ventajas: lectura/escritura de registros en cualquier orden, acceso muy rápido. Inconvenientes: hay que programar la relación contenido-posición y pueden existir huecos libres. Los binarios tienen lectura/escritura más rápida que los de texto (imagen binaria directa memoria↔disco; en texto todo se convierte a/desde ASCII). Pascal soporta el <b>archivo de registros</b>: un <b>puntero de archivo</b> apunta al registro 0 al abrir; cada lectura/escritura mueve el puntero al registro siguiente; <code>seek()</code> lo ubica en el registro solicitado.</p>
    <h3>Texto vs. binario (detalles)</h3>
    <p>El texto contiene líneas con marca de fin de línea automática (agregada por <code>writeln</code>); depende del OS (DOS/Windows: retorno de carro + avance de línea 0x0D0A). Al leer, el fin de línea se convierte en indicador de fin de cadena — transparente al usuario. En binario no hay conversiones ni marcas automáticas: solo las que el programador codifica; un binario puede contener texto pero no se considera dividido en líneas; sus datos cobran sentido al leerlos en el programa.</p>
    <h3>Sintaxis en Pascal</h3>
    <pre>var
  fd: TextFile;                      { texto }
  fd2: File of tRegistro;            { binario de registros }

begin
  assignfile(fd, 'prueba.txt');      { enlace físico-lógico }
  reset(fd);                         { abrir para LECTURA }
  rewrite(fd);                       { abrir para ESCRITURA (crea) }
  append(fd);                        { agregar/editar al final }
  writeln(fd, 'texto de prueba');    { escribir línea en texto }
  readln(fd, linea);                 { leer línea de texto }
  write(fd2, registro);              { escribir registro binario }
  read(fd2, registro);               { leer registro binario }
  CloseFile(fd);                     { cerrar }

  FilePos(fd);   { posición actual del puntero }
  EOF(fd);       { TRUE si fin de archivo }
  seek(fd, 3);   { puntero al 4to registro (binario) }
  Erase(fd);     { borrar el archivo }
  FileSize(fd);  { tamaño en bytes }
  Truncate(fd);  { truncar a un tamaño }
end;</pre>`,
  seudocodigo: `
    <h3>Recorrido completo de un archivo secuencial de texto</h3>
    <pre>procedimiento mostrarArchivo(nombre: cadena)
variables fd: archivoTexto; linea: cadena
inicio
  vincular(fd, nombre)      // assignfile
  abrirLectura(fd)          // reset
  mientras no finDeArchivo(fd) hacer    // EOF
     leerLinea(fd, linea)   // readln
     escribir(linea)
  fin_mientras
  cerrar(fd)                // CloseFile
fin</pre>
    <h3>Archivo binario de registros: alta y consulta directa</h3>
    <pre>tipo
  registro: tAuto
     cadena: marca; real: precio
  fin_registro
  archivo de tAuto: tArchivoAutos

var tArchivoAutos: fd

procedimiento agregarAuto(nombre: cadena; a: tAuto)
inicio
  vincular(fd, nombre)
  abrirLecturaEscritura(fd)      // reset (el archivo debe existir)
  posicionarse(fd, tamLogico(fd))   // seek al final: FileSize
  escribir(fd, a)                // write
  cerrar(fd)
fin

funcion leerAuto(nombre: cadena; n: entero): tAuto
inicio
  vincular(fd, nombre); abrirLectura(fd)
  posicionarse(fd, n)            // ACCESO ALEATORIO: salto directo
  leer(fd, auto)
  cerrar(fd)
  devolver auto
fin</pre>
    <p class="nota">La diferencia conceptual del final: en el <b>secuencial</b> para leer el registro 1000 pasaste por los 999 anteriores; en el <b>aleatorio</b>, seek te deja ahí en un paso. El "puntero de archivo" avanza solo después de cada read/write.</p>`,
  preguntas: [
    { q: '¿Por qué se necesitan archivos si ya hay arreglos?', a: 'Porque las estructuras internas (array, registro, conjunto) viven en memoria principal, que es volátil y de cardinalidad finita. Los archivos guardan datos en almacenamiento secundario de forma permanente, con cardinalidad potencialmente infinita (limitada por el medio físico).' },
    { q: 'Defina archivo. ¿Qué tipo de estructura es (homogénea/heterogénea, estática/dinámica)?', a: 'Estructura de datos que guarda en un dispositivo secundario una colección de elementos todos del mismo tipo (colección de registros semejantes). Es homogénea y dinámica: su tamaño no se conoce en compilación y puede variar durante la ejecución.' },
    { q: '¿Qué es el archivo lógico y el archivo físico?', a: 'El físico es el archivo real en el dispositivo de almacenamiento; el lógico es el nombre con que el programa lo referencia. Antes de trabajar hay que establecer el enlace (assignfile), apoyándose Pascal en el sistema operativo.' },
    { q: 'Enumere las operaciones básicas sobre archivos.', a: 'Vincular físico con lógico, abrir para procesamiento (lectura o escritura), cerrar, leer datos (inspeccionar la secuencia) y escribir datos (construir, agregar o modificar la secuencia).' },
    { q: 'Características de los archivos secuenciales.', a: 'La escritura siempre es al final; para leer una zona anterior hay que reposicionar al principio y avanzar; solo se abren para lectura o para escritura, nunca ambos a la vez; para acceder al registro n hay que pasar por los n-1 anteriores; tienen marca de fin de archivo (EOF). Corresponde a los archivos de texto.' },
    { q: 'Ventajas e inconvenientes de la organización directa (aleatoria).', a: 'Ventajas: se leen/escriben registros en cualquier orden y posición, acceso muy rápido. Inconvenientes: hay que programar la relación contenido-posición y pueden existir huecos libres entre registros.' },
    { q: 'Diferencias entre archivo de texto y binario.', a: 'Texto: dividido en líneas con marca de fin de línea automática (dependiente del SO, ej. 0x0D0A), conversiones de/hacia ASCII (más lento), byte 0x1A como fin de archivo. Binario: sin líneas ni conversiones (imagen del registro directa memoria-disco, más rápido), fin detectado según soporte/OS (longitud); los datos cobran sentido al leerlos en el programa.' },
    { q: '¿Qué hace seek, FilePos y EOF en Pascal?', a: 'seek(fd, n) posiciona el puntero de archivo en el registro n (ej. seek(fd,3): cuarto registro). FilePos devuelve la posición actual del puntero. EOF devuelve TRUE/FALSE según encuentre o no la marca de fin de archivo.' },
    { q: 'Diferencia entre reset, rewrite y append.', a: 'reset abre para lectura; rewrite abre para escritura creando/reemplazando el archivo; append abre para agregar/editar al final.' },
    { q: '¿Qué funciones permiten borrar, medir y truncar archivos?', a: 'Erase(fd) borra el archivo de disco; DeleteFile(nombre) lo elimina indicando su nombre; FileSize devuelve el tamaño en bytes; Truncate trunca el archivo a un determinado tamaño.' }
  ],
  actividades: [
    { t: 'Escriba el ciclo completo para leer un archivo de texto línea a línea y mostrarlo en un Memo.', a: 'var fd: TextFile; linea: string; begin assignfile(fd, "TEXTO.TXT"); reset(fd); while not EOF(fd) do begin readln(fd, linea); Memo1.Lines.Add(linea); end; CloseFile(fd); end;' },
    { t: '¿Qué error lógico hay en: rewrite(fd); readln(fd, linea);?', a: 'rewrite abre el archivo para ESCRITURA (y lo crea/reemplaza, vaciándolo si existía). No se puede leer de un archivo abierto solo para escritura; había que usar reset.' },
    { t: 'Diseñe el tipo de archivo para una agenda de contactos (nombre, teléfono) y el procedimiento para agregar un contacto al final.', a: 'type tContacto = record nombre: string; telefono: string; end;  var agenda: File of tContacto;  procedure agregar(var a: File of tContacto; c: tContacto); begin assignfile(a, "agenda.dat"); reset(a); seek(a, FileSize(a)); write(a, c); CloseFile(a); end;' },
    { t: '¿Por qué en un archivo secuencial "solo lectura o solo escritura, nunca ambos a la vez"? ¿Y en el aleatorio?', a: 'Porque la secuencia se inspecciona o se construye, no ambas cosas simultáneamente: la escritura va siempre al final y la lectura avanza desde el principio con el mismo puntero. En acceso aleatorio el puntero se posiciona con seek en cualquier registro, permitiendo leer y escribir registros en cualquier orden.' }
  ]
});

/* ---------- TEMA 7: ESTRUCTURAS ENLAZADAS ---------- */
TOPICS.push({
  id: 'enlazadas',
  icon: '🔗',
  title: 'Estructuras Enlazadas (Listas, Pilas y Colas)',
  resumen: 'Enlazadas vs. indexadas, nodos autorreferenciados, listas simples/dobles/circulares, pilas LIFO y colas FIFO con sus operaciones.',
  slides: [
    'https://pitch.com/v/programacin-i---punteros-b6t963/386fd16d-42fa-4034-b8d2-29ca7b71d6e2'
  ],
  notaFuente: 'Complementado con el apunte "4 Estructuras Enlazadas" (O. R. Bruno) y las diapositivas "Estructuras dinámicas: listas" (2020) del material.',
  simple: `
    <h3>Indexadas vs. enlazadas</h3>
    <p>En un <b>arreglo</b> (estructura <b>indexada</b>) las posiciones de memoria son contiguas: el siguiente lógico es el siguiente físico, y se accede con un índice. Pero su tamaño es fijo: o te quedás corto o desperdiciás memoria.</p>
    <p>En una estructura <b>enlazada</b> los elementos pueden estar <b>dispersos</b> en la memoria: cada uno es un <b>nodo</b> con al menos dos campos — la <b>información</b> y un <b>enlace</b> (puntero) que dice dónde está el siguiente. Solo hace falta saber dónde está el <b>primero</b>; el último apunta a <b>nil</b>.</p>
    <h3>La familia</h3>
    <ul>
      <li><b>Lista simple:</b> cada nodo apunta al siguiente; se recorre en un solo sentido.</li>
      <li><b>Lista doble:</b> cada nodo apunta al siguiente <b>y</b> al anterior; se recorre en ambos sentidos.</li>
      <li><b>Lista circular:</b> el último apunta al primero: no hay nil, la rueda nunca termina.</li>
      <li><b>Pila (LIFO):</b> solo se entra y sale por un extremo: el <b>último en entrar es el primero en salir</b>. Como una pila de platos. Operaciones: apilar (push) y desapilar (pop).</li>
      <li><b>Cola (FIFO):</b> se entra por atrás y se sale por adelante: el <b>primero en entrar es el primero en salir</b>. Como la fila del banco. Operaciones: encolar y eliminar primero.</li>
    </ul>
    <h3>¿Por qué son tan prácticas?</h3>
    <p>El <b>"enlace dinámico"</b>: insertar o borrar en el medio no mueve toda la memoria como en un arreglo — solo se pide/libera memoria y se reenlazan un par de punteros. Desventaja: cada nodo gasta memoria extra en el enlace, y para llegar a un elemento hay que <b>recorrer</b> desde el primero (no hay acceso directo por índice).</p>
    <h3>Los pasos de todo insertar/eliminar (la mecánica)</h3>
    <p>Insertar un nodo: 1) crear el nodo con <code>new</code>; 2) hacer que su enlace apunte a donde corresponda; 3) reenlazar el nodo anterior hacia él. <b>El orden importa</b>: si primero "cortás" el enlace viejo, perdés el resto de la lista. Eliminar: 1) usar un puntero auxiliar para no perder el nodo; 2) reenlazar; 3) liberar con <code>dispose</code>.</p>`,
  tecnico: `
    <h3>Estructuras enlazadas vs. indexadas</h3>
    <p>En las <b>indexadas</b> (tablas) las posiciones de memoria son contiguas: el primer elemento lógico coincide con el primero físico y el siguiente lógico con el siguiente físico (se accede incrementando el índice). Requieren establecer una <b>capacidad máxima</b> en declaración (tamaño fijo): riesgo de quedarse corto o de usar mal los recursos. En las <b>enlazadas</b>, el primer elemento lógico puede no coincidir con el primero físico; cada posición es un <b>nodo</b> con al menos dos campos: información y referencia al siguiente. Se necesita conocer la posición del primer elemento.</p>
    <h3>Asignación dinámica</h3>
    <p>Una estructura con asignación dinámica es un conjunto de elementos <b>homogéneos, no contiguos en memoria</b>, instanciados y/o liberados en tiempo de ejecución, manteniendo un orden lógico. Se define por inducción/recursión: la secuencia vacía es una secuencia; un elemento concatenado a una secuencia es otra secuencia. Beneficios: no se desperdicia espacio y el tamaño no está limitado. Desventaja: cada elemento destina recursos para referenciar al siguiente.</p>
    <h3>Nodos autorreferenciados</h3>
    <p>Un <b>tipo de dato autorreferenciado o recursivo</b> es un registro (<b>nodo</b>) con al menos dos campos: la información y un <b>puntero a una estructura del mismo tipo</b>. El último nodo contiene NULO en su campo de enlace. Debe existir una variable de control (puntero al primer nodo), inicialmente NULO (estructura vacía).</p>
    <pre>TPNodo = TIPO Apuntador a Nodo;
Nodo   = TIPO &lt; dato : Entero; sig : TPNodo &gt;;</pre>
    <h3>Punteros (repaso operativo)</h3>
    <ul>
      <li>Valores posibles: direcciones de memoria o NULO (compatible con cualquier puntero).</li>
      <li>Solo asignación interna; no se leen/escriben punteros.</li>
      <li><b>Nuevo(p):</b> reserva memoria para una variable anónima de tipo T y asigna a p su dirección (o NULO si no hay espacio). La variable queda sin inicializar.</li>
      <li><b>Destruir(p):</b> libera el espacio reservado con Nuevo. Buena práctica: asignar NULO tras destruir. Si dos punteros apuntan al mismo nodo y se destruye uno, el otro queda como <b>apuntador colgante</b>.</li>
      <li>Acceso al contenido: <code>p^</code> (o *p); a un campo: <code>p^.campo</code>.</li>
      <li>Asignación: <code>p ← q</code> copia la dirección (ambos apuntan al mismo nodo); <code>p^ ← q^</code> copia el contenido.</li>
    </ul>
    <h3>El tipo pila (LIFO)</h3>
    <p>Colección (posiblemente vacía) con inserción y eliminación por un único extremo: los elementos se eliminan en <b>orden inverso</b> al de inserción (último en entrar, primero en salir). Solo se toma el de la <b>cima</b>. Su <b>signatura</b> (operaciones del tipo): PilaVacia, EsPilaVacia, Apilar, Cima, Desapilar — con precondiciones: Cima y Desapilar exigen pila no vacía. Clasificación de operaciones: constructoras (el tipo aparece solo como resultado), modificadoras (como parámetro y resultado) y de consulta (solo como parámetro).</p>
    <p><b>Apilar (push):</b> 1) crear nodo; 2) nodo^.siguiente apunta a Pila; 3) Pila apunta al nuevo nodo. <b>Desapilar (pop):</b> 1) puntero auxiliar al primer nodo; 2) Pila avanza a Pila^.siguiente; 3) se conserva el contenido para retornarlo; 4) se libera el nodo auxiliar. Con un solo nodo también funciona: Pila queda NULO.</p>
    <h3>El tipo cola (FIFO)</h3>
    <p>Difiere de la pila solo en la forma de inserción/extracción: <b>primero en entrar, primero en salir</b> (como las colas cotidianas). Operaciones: ColaVacia, EsColaVacia, Encolar, Primero, EliminarPrimero. Requiere punteros <b>primero</b> y <b>último</b>.</p>
    <p><b>Encolar:</b> 1) nodo^.siguiente apunta a NULO (siempre); 2) si la cola está vacía, primero y último apuntan a nodo; si no, último^.siguiente apunta a nodo y se actualiza último. <b>Eliminar primero:</b> se lee el nodo apuntado por primero, se avanza primero a primero^.siguiente y se libera el nodo.</p>
    <h3>Comparación semántica (atención en el examen)</h3>
    <p>Si p1 y p2 son de tipo Pila (que es un puntero), <code>p1 = p2</code> compara <b>apuntadores</b>: devuelve verdadero solo si apuntan a la misma dirección de memoria — no compara si las pilas contienen los mismos elementos en el mismo orden.</p>
    <h3>Operaciones con listas</h3>
    <p>Crear la estructura; recorrerla (parcial o totalmente); agregar/insertar nodos en distintos lugares y con criterios variados; localizar un elemento; borrar un elemento de posición particular o desconocida. La mayor facilidad de las listas es el <b>"enlace dinámico"</b>: intercalar o eliminar valores sin movimiento masivo de memoria, solo pidiendo/liberando memoria y reenlazando los nodos involucrados.</p>
    <pre>{ Crear una secuencia leyendo n valores (queda en orden inverso) }
function CrearSecuencia(n: integer): TPNodo;
var p, q, r: TPNodo; i, v: integer;
begin
  p := NULO;                    { estructura vacía }
  for i := 1 to n do
  begin
    read(v);
    new(r);                     { instancia y pide memoria }
    r^ := &lt;v, p&gt;;               { guarda v y enlaza con el que era primero }
    p := r                      { el nuevo nodo pasa a ser el primero }
  end;
  CrearSecuencia := p
end;

{ Recorrido }
q := p;
while q &lt;&gt; NULO do
begin
  write(q^.dato);
  q := q^.sig
end;

{ Destrucción }
while p &lt;&gt; NULO do
begin
  q := p;  p := p^.sig;  dispose(q)
end;</pre>
    <p>Importante: aunque p y r son locales de la función y desaparecen al concluir, las <b>variables dinámicas</b> creadas con new persisten y siguen accesibles a través del valor retornado.</p>`,
  seudocodigo: `
    <h3>Insertar al inicio de una lista simple (el patrón de todos los insertar)</h3>
    <pre>procedimiento insertarInicio(var primero: pNodo; dato: entero)
variables nuevo: pNodo
inicio
  new(nuevo)                    // 1. crear el nodo
  nuevo^.info := dato
  nuevo^.sig := primero         // 2. el nuevo enlaza con el PRIMERO VIEJO
  primero := nuevo              // 3. recién ahora la lista lo toma como cabeza
fin</pre>
    <p class="nota">⚠️ Si hicieras primero := nuevo ANTES que nuevo^.sig := primero, perderías toda la lista: el orden de los enlaces es la respuesta de examen clásica.</p>
    <h3>Recorrido: el patrón del "remero"</h3>
    <pre>procedimiento listar(primero: pNodo)
variables q: pNodo
inicio
  q := primero
  mientras q &lt;&gt; nil hacer       // nil = pared del fondo
     escribir(q^.info)
     q := q^.sig                // avanzar: siempre con el AUXILIAR
  fin_mientras
fin</pre>
    <h3>Pila: apilar y desapilar (LIFO)</h3>
    <pre>funcion apilar(cima: pNodo; c: caracter): pNodo
variables q: pNodo
inicio
  new(q); q^.dato := c
  q^.sig := cima               // el nuevo se pone ARRIBA de todo
  apilar := q                  // nueva cima
fin

funcion desapilar(var cima: pNodo): caracter
variables q: pNodo
inicio
  // PRE: la pila NO está vacía
  q := cima
  desapilar := q^.dato         // 1. leer el valor
  cima := cima^.sig            // 2. la cima baja al segundo
  dispose(q)                   // 3. liberar el viejo tope
fin</pre>
    <h3>Cola: encolar (FIFO)</h3>
    <pre>procedimiento encolar(var primero, ultimo: pNodo; dato: entero)
variables nuevo: pNodo
inicio
  new(nuevo); nuevo^.info := dato
  nuevo^.sig := nil                  // SIEMPRE apunta a nil
  si primero = nil entonces          // cola vacía
     primero := nuevo; ultimo := nuevo
  sino
     ultimo^.sig := nuevo            // se engancha al final
     ultimo := nuevo                 // y pasa a ser el último
  fin_si
fin</pre>
    <p class="nota">Resumen LIFO/FIFO para el oral: la <b>pila</b> es una pila de platos (solo se toca la cima: push/pop). La <b>cola</b> es la fila del supermercado (entra al fondo, sale el primero: encolar/eliminar primero).</p>`,
  preguntas: [
    { q: 'Diferencia entre estructuras indexadas y enlazadas.', a: 'Indexadas: memoria contigua, el siguiente lógico es el siguiente físico, acceso por índice, tamaño fijo definido en declaración. Enlazadas: elementos físicamente dispersos con orden lógico, cada nodo referencia al siguiente, solo se necesita conocer el primero, tamaño dinámico en ejecución.' },
    { q: '¿Qué es un nodo autorreferenciado?', a: 'Un registro con al menos dos campos: la información y un puntero a una estructura de su mismo tipo. El último nodo tiene NULO en el enlace. La definición es recursiva (secuencia vacía; elemento concatenado a secuencia).' },
    { q: '¿Qué es la estructura vacía y cómo se representa?', a: 'La variable de control (puntero al primer nodo) apunta a NULO: indica que la secuencia no tiene elementos.' },
    { q: 'Ventajas y desventajas de las estructuras con asignación dinámica frente a las tablas.', a: 'Ventajas: no se desperdicia espacio (la memoria se pide a medida) y el tamaño no está limitado. Desventaja: cada elemento destina recursos extra para referenciar al siguiente.' },
    { q: '¿Qué es un apuntador colgante?', a: 'Un puntero que contiene una dirección que ya fue liberada (ej.: dos punteros apuntan al mismo nodo y se destruye con Destruir; el otro queda colgante). Es responsabilidad del programador no acceder a direcciones no válidas; buena práctica: asignar NULO tras destruir.' },
    { q: 'Diferencia entre p ← q y p^ ← q^.', a: 'p ← q copia la DIRECCIÓN: ambos punteros apuntan al mismo nodo. p^ ← q^ copia el CONTENIDO: cada nodo conserva su dirección pero sus datos se igualan.' },
    { q: 'Defina pila y sus operaciones (signatura).', a: 'Colección LIFO: los elementos se eliminan en orden inverso al de inserción; solo se accede a la cima. Operaciones: PilaVacia (constructora), Apilar y Desapilar (modificadoras), EsPilaVacia y Cima (consulta). Cima y Desapilar tienen precondición de pila no vacía.' },
    { q: 'Algoritmo de push y pop en pila enlazada.', a: 'Push: 1) crear nodo; 2) nodo^.siguiente apunta a Pila; 3) Pila apunta al nuevo nodo. Pop: 1) puntero auxiliar al primer nodo; 2) Pila avanza a Pila^.siguiente; 3) conservar el contenido para retornarlo; 4) liberar el nodo auxiliar.' },
    { q: 'Defina cola y sus operaciones.', a: 'Estructura FIFO: primero en entrar, primero en salir. Operaciones: ColaVacia, EsColaVacia, Encolar, Primero, EliminarPrimero. Requiere punteros primero y último. Encolar: nodo^.siguiente = NULO siempre; si está vacía, primero y último apuntan al nodo; si no, último^.siguiente = nodo y se actualiza último.' },
    { q: '¿Por qué "si p1 = p2" no compara dos pilas?', a: 'Porque Pila es un tipo apuntador: la igualdad compara direcciones de memoria, no los elementos ni su orden. Devuelve verdadero solo si ambos punteros apuntan a la misma dirección.' },
    { q: '¿Qué beneficio da el "enlace dinámico" de las listas?', a: 'Permite intercalar o eliminar valores sin movimiento masivo de memoria: basta pedir o liberar memoria y reenlazar los nodos involucrados — a diferencia del arreglo, donde insertar en el medio desplaza todos los elementos siguientes.' }
  ],
  actividades: [
    { t: 'Trace el procedimiento insertarInicio con la lista 5→8→nil insertando el 3. Indique el orden correcto de las asignaciones y qué pasa si se invierte.', a: 'Correcto: new(nuevo); nuevo^.info:=3; nuevo^.sig:=primero (apunta al 5); primero:=nuevo. Resultado: 3→5→8→nil. Si primero:=nuevo se hace primero, se pierde la referencia al 5 y toda la lista queda inaccesible (memoria perdida).' },
    { t: 'Escriba el algoritmo de recorrido de una lista y justifique por qué se usa un puntero auxiliar.', a: 'q := primero; mientras q <> nil hacer escribir(q^.info); q := q^.sig. El auxiliar evita mover la variable de control (primero): si se recorriera con primero, al terminar quedaría en nil y se perdería el acceso a la lista.' },
    { t: 'Explique qué devuelve desapilar y qué pasa si la pila tenía un solo nodo.', a: 'Devuelve el contenido de la cima (leer y eliminar). Con un solo nodo: Pila^.siguiente es NULO, entonces tras el avance Pila queda NULO: pila vacía. El proceso es el mismo, no hay caso especial.' },
    { t: 'Simule encolar 4, 7, 2 en una cola vacía y luego eliminar primero. ¿Qué se elimina?', a: 'Cola: primero→[4]→[7]→[2]←ultimo. Eliminar primero saca el 4 (FIFO: primero en entrar, primero en salir); primero avanza a [7]. Contraste: en una pila con esas inserciones, el último en entrar (2) sería el primero en salir.' },
    { t: 'Escriba el algoritmo DestruirSecuencia y explique por qué no basta con dispose(primero).', a: 'mientras p <> nil hacer q := p; p := p^.sig; destruir(q). dispose(primero) solo libera el PRIMER nodo: el resto queda reservado e inaccesible (memoria perdida). Hay que guardar el siguiente ANTES de destruir el actual, o se pierde el enlace.' }
  ]
});

/* ---------- TEMA 8 (BONUS): ALGORITMOS VORACES ---------- */
TOPICS.push({
  id: 'voraces',
  icon: '🪙',
  title: 'Bonus: Algoritmos Voraces (Greedy)',
  resumen: 'El esquema voraz para problemas de optimización: candidatos, solución factible, función de selección; cambio de monedas y la mochila.',
  slides: [],
  notaFuente: 'Temas extraídos de las diapositivas "ALGORITMOS VORACES" del material enviado (no figuran en el resumen de Pitch). Confirmá con la cátedra si entra en tu final.',
  simple: `
    <h3>La idea en una frase</h3>
    <p>Un algoritmo <b>voraz</b> (greedy) resuelve un problema tomando en cada paso <b>"el mejor candidato disponible en este momento"</b>, sin arrepentirse ni mirar el futuro. Espera que esa suma de decisiones locales lleve a la mejor solución global.</p>
    <h3>¿Para qué tipo de problemas sirve?</h3>
    <p>Para problemas de <b>optimización</b>: hay n candidatos, un subconjunto que cumple las restricciones se llama <b>solución factible</b>, y hay que conseguir la factible que maximice o minimice una <b>función objetivo</b> (esa es la <b>solución óptima</b>). Ejemplos: el cambio en monedas con la menor cantidad de monedas, un camino mínimo en un grafo, la mochila, ordenar tareas por un computador.</p>
    <h3>Cómo procede el esquema</h3>
    <ol>
      <li>Se arranca con el conjunto de escogidos <b>vacío</b>.</li>
      <li>En cada paso se intenta añadir "el mejor" de los no escogidos, usando una <b>función de selección</b>.</li>
      <li>Se comprueba si el conjunto elegido sigue siendo <b>completable</b>: si no, se rechaza el candidato y no se lo vuelve a considerar; si sí, queda incorporado para siempre.</li>
      <li>El algoritmo termina cuando el conjunto escogido es una <b>solución</b>. Es correcto si esa solución es siempre óptima.</li>
    </ol>
    <h3>El ejemplo clásico: el cambio en monedas</h3>
    <p>Devolver un importe con el mínimo de monedas: la función de selección es "tomar siempre la moneda de mayor valor que no supere lo que falta". Con monedas de 25, 10, 5 y 1 funciona perfecto... pero ojo: voraz no siempre es óptimo para cualquier sistema de monedas. Esa aclaración suma en el oral.</p>
    <h3>La mochila (fraccionable)</h3>
    <p>n objetos con peso pᵢ y beneficio bᵢ, mochila de capacidad C; se puede meter una fracción xᵢ de cada objeto y se gana bᵢ·xᵢ. Objetivo: maximizar el beneficio total. Estrategia voraz: meter primero los de mejor relación beneficio/peso.</p>`,
  tecnico: `
    <h3>El esquema voraz</h3>
    <p>Uno de los esquemas más simples y utilizados. Se emplea para resolver problemas de <b>optimización</b>:</p>
    <ul>
      <li>Existe una entrada de tamaño n: los <b>candidatos</b> a formar parte de la solución.</li>
      <li>Existe un subconjunto de esos n candidatos que satisface ciertas restricciones: <b>solución factible</b>.</li>
      <li>Hay que obtener la solución factible que maximice o minimice una <b>función objetivo</b>: <b>solución óptima</b>.</li>
    </ul>
    <p>El esquema procede por pasos:</p>
    <ul>
      <li>Inicialmente el conjunto de candidatos escogidos es vacío.</li>
      <li>En cada paso se intenta añadir a los escogidos "el mejor" de los no escogidos <b>(sin pensar en el futuro)</b>, mediante una <b>función de selección</b> basada en algún criterio de optimización (puede coincidir o no con la función objetivo).</li>
      <li>Tras cada paso se verifica si el conjunto seleccionado es <b>completable</b> (si añadiendo más candidatos puede llegarse a una solución). Si no es completable, se rechaza el último candidato elegido y <b>no se vuelve a considerar</b>; si es completable, se incorpora y <b>permanece siempre</b>.</li>
      <li>Tras cada incorporación se comprueba si el conjunto resultante es una solución; el algoritmo termina al obtenerla. El algoritmo es <b>correcto</b> si la solución encontrada es siempre óptima.</li>
    </ul>
    <h3>Esquema genérico</h3>
    <pre>función voraz(C: conjunto) devuelve conjunto   {C: candidatos}
principio
  S := Ø;                          {S: solución en construcción}
  mientras ¬solución(S) ∧ C ≠ Ø hacer
     x := elemento de C que maximiza seleccionar(x);
     C := C − {x};
     si completable(S ∪ {x}) entonces S := S ∪ {x};
  fmq;
  si solución(S) entonces devuelve S
  sino devuelve "no hay solución"
fin</pre>
    <h3>Problema del cambio en monedas</h3>
    <p>Devolver una cantidad de pesos con el menor número de monedas, con cantidad suficiente de cada tipo. Elementos del esquema aplicados:</p>
    <ul>
      <li><b>Candidatos:</b> cada moneda de los diferentes tipos.</li>
      <li><b>Solución:</b> conjunto de monedas cuyo valor total es igual al importe.</li>
      <li><b>Completable:</b> la suma de las monedas escogidas no supera el importe.</li>
      <li><b>Función de selección:</b> elegir la moneda de mayor valor entre las candidatas.</li>
      <li><b>Función objetivo:</b> minimizar el número total de monedas usadas.</li>
    </ul>
    <pre>tipo moneda = (M25, M10, M5, M1);
función cambia(importe: nat; valor: vector[moneda] de nat) devuelve vector[moneda] de nat
variables mon: moneda; cambio: vector[moneda] de nat
principio
  para todo mon en moneda hacer cambio[mon] := 0;
  para mon := M25 hasta M1 hacer
     mientras valor[mon] ≤ importe hacer
        cambio[mon] := cambio[mon] + 1;
        importe := importe − valor[mon]
     fmq
  fpara;
  devuelve cambio
fin</pre>
    <h3>Problema de la mochila (fraccionable)</h3>
    <p>n objetos fraccionables; el objeto i tiene peso pᵢ (1 ≤ i ≤ n); la mochila tiene capacidad C. Si se mete una fracción xᵢ (0 ≤ xᵢ ≤ 1) del objeto i, se consigue un beneficio bᵢ·xᵢ. Objetivo: llenar la mochila <b>maximizando el beneficio total</b>.</p>`,
  seudocodigo: `
    <h3>El voraz en su forma más desnuda</h3>
    <pre>S := {}                       // arranco sin nada escogido
mientras no esSolucion(S) y quedanCandidatos() hacer
   x := mejorCandidato(C)     // función de selección: "el mejor ahora"
   quitar(x, C)               // no se lo vuelve a considerar
   si esCompletable(S + {x}) entonces
      S := S + {x}            // si sirve, queda para siempre
   fin_si
fin_mientras
si esSolucion(S) entonces devolver S
sino devolver "sin solución"</pre>
    <h3>El cambio: paso a paso con importe = 63 y monedas 25, 10, 5, 1</h3>
    <pre>falta=63 → tomo 25 (cabe) → cambio={25}, falta=38
falta=38 → tomo 25         → cambio={25,25}, falta=13
falta=13 → 25 no cabe; tomo 10 → falta=3
falta=3  → tomo 1, 1, 1    → cambio={25,25,10,1,1,1}
total: 6 monedas (óptimo para este sistema de monedas)</pre>
    <p class="nota">Para el oral: la estrategia voraz toma decisiones <b>locales</b> ("la mejor moneda ahora") y nunca las revierte. Con el sistema 25/10/5/1 el resultado es óptimo, pero con otros sistemas (ej. 1, 3, 4 y cambio=6: voraz da 4+1+1=3 monedas; óptimo es 3+3=2) puede fallar. La <b>corrección del voraz debe demostrarse problema por problema</b>.</p>`,
  preguntas: [
    { q: '¿Qué es un algoritmo voraz y para qué tipo de problemas se emplea?', a: 'Esquema que procede por pasos añadiendo en cada uno "el mejor" candidato sin pensar en el futuro. Se emplea típicamente en problemas de optimización: encontrar la solución factible que maximice/minimice una función objetivo.' },
    { q: 'Defina candidatos, solución factible y solución óptima.', a: 'Candidatos: la entrada de tamaño n que puede formar parte de la solución. Solución factible: subconjunto de candidatos que satisface las restricciones. Solución óptima: la solución factible que maximiza o minimiza la función objetivo.' },
    { q: '¿Qué es la función de selección y qué relación tiene con la función objetivo?', a: 'El criterio con que se elige "el mejor" candidato en cada paso; puede coincidir o no con la función objetivo.' },
    { q: '¿Qué significa que un conjunto escogido sea "completable"? ¿Qué se hace si no lo es?', a: 'Que añadiendo más candidatos puede llegarse a una solución. Si el conjunto no es completable, se rechaza el último candidato elegido y no se vuelve a considerar en el futuro; si es completable, se incorpora y permanece siempre.' },
    { q: '¿Cuándo es correcto un algoritmo voraz?', a: 'Cuando la solución que encuentra es siempre óptima (la corrección se demuestra problema por problema; el voraz no garantiza optimalidad para cualquier problema).' },
    { q: 'Enuncie los elementos del esquema voraz en el problema del cambio de monedas.', a: 'Candidatos: las monedas de cada tipo; solución: conjunto de monedas cuyo valor total iguala el importe; completable: la suma escogida no supera el importe; función de selección: la moneda de mayor valor; función objetivo: minimizar el número total de monedas.' },
    { q: 'Plantee la mochila fraccionable como problema de optimización.', a: 'n objetos con peso pᵢ y capacidad C; se mete una fracción xᵢ ∈ [0,1] del objeto i obteniendo beneficio bᵢ·xᵢ; se busca llenar la mochila maximizando el beneficio total.' }
  ],
  actividades: [
    { t: 'Ejecute el voraz de cambio con importe=41 y monedas 25,10,5,1. ¿Cuántas monedas usa?', a: '25 → falta 16; 10 → falta 6; 5 → falta 1; 1. Total: 4 monedas (25+10+5+1).' },
    { t: 'Con monedas {1,3,4} e importe 6, ¿qué da el voraz y cuál es el óptimo? ¿Qué concluye?', a: 'Voraz: 4+1+1 = 3 monedas. Óptimo: 3+3 = 2 monedas. Conclusión: el esquema voraz no siempre produce la solución óptima; su corrección depende del problema (y de la función de selección).' },
    { t: 'Complete el esquema genérico voraz: ¿qué hace el algoritmo si al agotar los candidatos S no es solución?', a: 'Devuelve "no hay solución": termina indicando que ningún subconjunto factible alcanzable por esa estrategia resuelve el problema.' }
  ]
});
