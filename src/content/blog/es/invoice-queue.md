---
title: "El botón de enviar que hacía esperar horas a contabilidad"
description: "Contabilidad enviaba cientos de facturas al día con un botón y esperaba horas a que terminara. Cómo lo resolvieron trabajos en segundo plano y colas."
pubDate: 2026-11-30
category: case-study
company: "Empresa de logística"
card:
  problem: "Contabilidad enviaba por lo menos 800 documentos al día con un botón y esperaba horas a que terminara. Si uno fallaba, no había cómo saber cuáles ya habían salido."
  action: "Escribí un servicio que envía los correos en segundo plano. Otro servicio pequeño actualiza el estado de cada factura según su propio resultado. Si algo falla reintentan solo eso, y ya no hay duplicados."
  result: "Contabilidad pasó de esperar horas a dar clic en enviar y seguir con lo suyo."
---

## Contexto

Era una empresa de logística en Ecuador que manejaba importaciones y
exportaciones para cientos de clientes. Contabilidad usaba un módulo para
enviarles las facturas a esos clientes. Cargaba lo que cada cliente estaba
pagando, generaba los documentos y se los mandaba por correo como adjuntos. No
eran solo facturas. Según el cliente había otros documentos relacionados con
los servicios que dábamos, y los formatos cambiaban según ciertas condiciones.

Esto pasaba todos los días, para cientos de clientes. La pantalla era simple:
una lista de facturas pendientes. Se podía abrir una para ver algunos detalles,
pero en la práctica el usuario las seleccionaba todas y le daba a enviar.

Yo era desarrollador senior ahí. Esto me llegó cuando el problema ya era lo
bastante grande.

## El problema

Detrás de ese botón había una operación bloqueante. El backend recorría las
facturas seleccionadas en un loop, una por una, generando los documentos y
enviando cada correo. Cuando la empresa era pequeña y se enviaban unas decenas
al día, no había problema. Para cuando yo estaba ahí eran por lo menos 800
documentos al día, y podían llegar a miles.

Entonces el usuario se quedaba horas mirando un diálogo de carga hasta que todo
terminara. Y si uno fallaba en el camino, toda la operación devolvía un error.

Cada factura tenía un estado, pero los estados se actualizaban recién cuando
todo terminaba. Después de un error, a veces nada había cambiado, aunque muchos
correos ya hubieran salido. El usuario no tenía cómo saber cuáles. En
contabilidad no se puede mandar el mismo documento dos veces, así que tocaba
revisar uno por uno qué se había enviado, y luego no seleccionar esos o
cambiarles el estado a mano.

## Lo que hice

### Un servicio que ya teníamos

Justo antes habíamos hecho un servicio pequeño con un solo propósito: generar y
enviar correos en segundo plano con Hangfire. Lo escribí yo, y era tan simple
como suena, un par de endpoints. Recibe los datos, incluyendo qué plantillas
usar para el correo y los adjuntos, y hace todo el trabajo en segundo plano.
Cuando termina, pone un evento en una cola de RabbitMQ diciendo si funcionó o
falló, con algunos datos. La empresa recién estaba empezando a armar trabajos
asíncronos como este.

Quedamos en usarlo para arreglar también el módulo de contabilidad. Para eso le
agregamos una cosa: quien lo llama decide a qué colas van los eventos de
resultado. Eso sirvió justo después.

### Un servicio pequeño solo para este módulo

La idea era que el backend viejo dejara de hacer el trabajo él mismo. Ya tenía
los datos, así que solo los armaría y se los pasaría al servicio de correos.
Pero entonces necesitábamos escuchar los resultados, para saber qué correos
salieron y actualizar cada estado.

El backend viejo no podía hacer eso. Estaba en .NET Framework, sin las
herramientas que hay hoy, así que no podíamos simplemente levantar un
background host adentro para suscribirnos a los mensajes. Entonces hicimos un
servicio aparte, en una versión más nueva de .NET, solo para este módulo.

Ahora el botón de enviar solo manda los ids de las facturas seleccionadas a este
servicio nuevo. El servicio arma los datos y se los manda al servicio de correos
como un trabajo en segundo plano. Un background host espera los eventos de
éxito y de fallo y actualiza los estados y otra información en la base de
datos. Cada factura tiene su propio estado según su propio resultado.

## Resultado

Ahora el usuario selecciona lo que quiere enviar, le da a enviar y eso es todo.
Puede irse y hacer lo que quiera. Cuando regresa ve cuántos salieron bien y
cuántos fallaron, corrige los que fallaron y reintenta lo que necesite. Ya no
hay duplicados.

## Lo que haría distinto

Hay dos cosas que dejamos de lado y que hoy haría desde el principio.

No pusimos una dead letter queue. En casos muy raros el evento de resultado
nunca llegaba, así que el estado en la base de datos nunca se actualizaba.
Pasaba tan poco que lo dejamos para "después". No es difícil de agregar, y
permitiría recuperarse de esos casos.

Tampoco agregamos suficiente observabilidad. Para cuando me fui no hacía mucha
falta, pero a medida que esto crezca me imagino que sí. Como mínimo, agregaría
buen logging.

## Lo que le diría a un cliente

El trabajo asíncrono vale la pena. Cualquier operación larga y pesada en la que
un usuario se queda esperando probablemente puede ir a segundo plano, y esto
fue solo un caso. Las colas y los eventos tienen muchos otros usos.

Pero hacen que depurar sea mucho más difícil. Con varios servicios trabajando de
forma asíncrona, la única forma de rastrear qué pasó cuando algo falla es tener
buena observabilidad. Alguien que no sabe qué buscar no va a encontrar el
error. Así que si van por ahí, planifiquen el logging y la dead letter queue
desde el principio, no para después.
