---
title: "El servicio de SAP que congelaba a contabilidad"
description: "Un servicio viejo entre contabilidad y SAP se congelaba varias veces al día. Cómo encontré la causa sin soporte del proveedor y qué lo arregló."
pubDate: 2026-11-26
category: case-study
company: "Empresa de logística"
card:
  problem: "El servicio que enviaba los datos financieros a SAP se congelaba, y el equipo de IT tenía que reiniciarlo a mano, a veces varias veces al día."
  action: "Lo rehíce para poder depurarlo y encontré la causa: la licencia solo permitía una sesión a la vez. Hice que cada operación espere su turno."
  result: "No se volvió a congelar. Funcionó por lo menos un año sin reinicios."
---

## Contexto

Era una empresa de logística en Ecuador que manejaba importaciones y
exportaciones para cientos de clientes. Contabilidad dependía de un servicio pequeño que tomaba
nuestros datos financieros y los enviaba a SAP, a una base de datos HANA. Estaba
hecho en .NET Framework 4.6 y llevaba años funcionando.

Yo era desarrollador senior ahí. No escribí el servicio y no era mío. Para
entonces ya había arreglado bugs difíciles de encontrar y problemas de
rendimiento en varios otros servicios, y se había notado que era rápido para eso.
La mayor parte del equipo estaba en otras prioridades y esto se rompía todos los
días, así que me tocó a mí.

## El problema

El servicio no siempre fue así. A medida que la empresa creció, fue empeorando.
En fechas importantes bloqueaba a contabilidad por completo y el equipo de IT
tenía que reiniciarlo todo a mano, a veces varias veces al día.

Para contabilidad una sola operación ya tomaba varios minutos. Cuando se
congelaba, esperaban esos minutos, al final les salía un error y luego tenían que
esperar a que IT lo reinicie para volver a empezar. Para IT era el mismo reinicio
tedioso una y otra vez.

El desarrollador que lo escribió pensaba que era un bug en algún lado, un loop
que nunca terminaba y acumulaba memoria hasta que el servicio se caía. Nadie lo
sabía con certeza.

## Primero, que se pueda depurar

Tal como estaba, el servicio era muy difícil de depurar. Así que antes de buscar
la causa lo rehíce. Lo pasé a una versión más nueva de .NET que la librería de
SAP sí soportaba y rehíce la estructura del proyecto. Arreglé loops y bugs,
agregué manejo de errores, logging y observabilidad, y pedí un servidor con más
recursos.

En el camino encontré cosas que no tenían por qué ser lentas. Por ejemplo, el
servicio generaba y enviaba sus documentos uno por uno dentro de un loop, una
especie de N+1. Lo saqué del loop y lo hice en lote.

Todavía no sabía cuál era el problema. Igual subí todo esto, una vez que estuve
seguro de que se comportaba igual que antes, porque iba a hacer mucho más fácil
encontrar el bug real. Ayudó más de lo que esperaba. Cada operación tomaba como
mucho la mitad del tiempo y los congelamientos pasaban menos. Pero seguían
pasando.

## Encontrar la causa

Al principio no tenía idea. Probé muchas cosas. Lo primero que pensé fue que
faltaba un `await` en algún lado y que eso bloqueaba hilos. No era eso.

La pista llegó cuando levanté varias instancias del servicio en local. En una de
ellas pausé el debugger justo después de que hizo login en HANA. La siguiente
instancia que probé se quedó bloqueada por completo. No fallaba, simplemente se
quedaba ahí.

Nuestra licencia limitaba cómo podíamos conectarnos: solo una sesión podía estar
conectada a la base de datos a la vez. Y por alguna razón, esa versión de HANA no
liberaba la sesión apenas un hilo hacía logout. Entonces, cuando dos
operaciones se cruzaban, la segunda esperaba un login que nunca llegaba. Nunca
supe por qué HANA se comportaba así.

Para confirmarlo, le pedí a alguien de contabilidad que corra algo que tome
bastante tiempo, y vi cómo pasaba.

## La solución

La mejor solución probablemente era dejar de hacer login en cada operación y
mantener una sola conexión permanente. Decidimos no hacerlo. Con una sola sesión
disponible, si alguien necesitaba entrar a la base de datos a mano, primero
tendría que matar la aplicación. No estaba del todo convencido, pero mi jefe
llevaba mucho más tiempo que yo trabajando con este servicio de SAP y conocía
riesgos que yo no. Así que busqué otra cosa.

Tampoco había mucho con qué trabajar. No tenía acceso al soporte de SAP. El SDK
casi no tenía documentación, ni en internet ni en ningún otro lado. No encontré
soporte para pools de conexiones y más licencias no eran una opción.

Así que agregué un semáforo. Solo un hilo puede estar conectado a SAP y haciendo
operaciones a la vez. El resto espera su turno.

Eso cuesta algo de tiempo cuando varias personas usan el servicio a la vez,
porque una petición espera a que terminen los inserts de las otras. Esas esperas
eran cortas, y con todo lo demás más rápido, contabilidad quedó contenta. Nadie
se opuso tampoco. Nadie tenía una mejor idea, y si no funcionaba íbamos a seguir
intentando.

## Resultado

No se volvió a congelar. Funcionó por lo menos un año sin reinicios.

## Lo que le diría a un cliente

Primero, si se puede, cambien a un proveedor que de verdad les dé soporte.
Averiguar cómo se comporta su base de datos le toca al proveedor, no a ustedes.
SAP se usa tanto que no creo que esto tuviera que ser tan difícil. Si hubiera
podido trabajar con ellos y conseguir documentación decente del SDK, estoy seguro
de que había mejores opciones.

Si eso no es posible, recién ahí busquen la solución por su cuenta. Nuestra causa
era muy específica y dudo que mucha gente se tope con la misma. Pero cuando una
aplicación entera se congela así, normalmente hay algo bloqueando hilos. Por ahí
empezaría yo.
