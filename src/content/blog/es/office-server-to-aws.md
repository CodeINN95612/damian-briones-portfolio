---
title: "Del servidor de la oficina a AWS, por etapas"
description: "Escenario de ejemplo: una distribuidora ficticia tiene todo su sistema en un servidor de la oficina. Cómo planificaría el paso a AWS, etapa por etapa."
pubDate: 2026-12-27
category: cloud
example: true
company: "Distribuidora ficticia"
card:
  problem: "El inventario y la facturación corren en un solo servidor en la oficina. Si se va la luz o falla un disco, la empresa no puede vender."
  action: "Primero sacaría los respaldos de la oficina. Después armaría una copia en AWS, la probaría con los usuarios y recién ahí haría el cambio."
  result: "Al final deberías tener el sistema fuera de la oficina, respaldos que ya se restauraron al menos una vez y un camino de regreso si algo sale mal."
---

## El escenario

Imagina una distribuidora de 40 personas en Quito, con dos bodegas. Su sistema
propio maneja inventario, pedidos y facturación. Es una aplicación web en .NET
con una base de datos PostgreSQL, y todo corre en un servidor que está en la
oficina.

Lo montó un desarrollador que ya no trabaja ahí. El equipo actual sabe usarlo y
hacer cambios pequeños, pero nadie ha tenido que instalarlo desde cero.

## El problema

Si se va la luz o el internet de la oficina, las bodegas no pueden facturar. El
respaldo es una copia nocturna a un disco externo que está conectado al mismo
servidor. Nadie ha intentado restaurarla.

Entonces hay dos riesgos distintos. El primero es quedarse sin sistema unas
horas. El segundo es perder los datos, y ese es mucho peor.

## Qué haría

### Primero, los respaldos

Esto no espera a la migración. Mandaría una copia diaria de la base de datos y
de los archivos a S3, con versionado, para que un borrado por error se pueda
recuperar.

Después restauraría esa copia en otra máquina. Hasta no hacer eso no sabemos si
el respaldo sirve. También nos diría cuánto tarda, y ese número importa el día
que haga falta de verdad.

### Entender qué hay

Haría una lista de lo que corre en ese servidor: la aplicación, tareas
programadas, carpetas compartidas, impresoras, integraciones. En un servidor que
lleva años en una oficina casi siempre hay algo que nadie mencionó. Prefiero
encontrarlo ahí que el día del cambio.

### Armar la copia en AWS

Para este tamaño haría algo simple:

- La aplicación en una instancia de EC2.
- La base de datos en RDS, en una red privada, con respaldos automáticos.
- Los archivos en S3.
- Todo escrito en OpenTofu, para que se pueda volver a crear y no dependa de lo
  que recuerde una persona.

Cargaría una copia de los datos y pediría a unas pocas personas de cada bodega
que trabajen ahí un rato, con sus tareas de siempre. También mediría si se siente
más lento, porque ahora cada clic sale a internet.

### El cambio

Lo haría un fin de semana. Se detiene el sistema viejo, se hace la última copia,
se restaura en AWS, se revisa y se cambia la dirección a la que entran los
usuarios.

Sí hay un corte, y prefiero decirlo desde el principio. La prueba de
restauración nos dice más o menos cuánto va a durar, así que se puede avisar con
tiempo.

El servidor viejo se queda apagado pero intacto unas semanas. Si el lunes algo
sale mal se puede volver, aunque lo que se haya registrado en AWS habría que
pasarlo de regreso. Por eso la decisión de volver se toma temprano, no el jueves.

## Lo que dejaría fuera

Kubernetes, para empezar. Es demasiado para una sola aplicación y alguien
tendría que mantenerlo.

Tampoco pasaría a contenedores en el mismo proyecto. Me gustan y probablemente
sea el siguiente paso, pero cambiar de lugar y de forma a la vez hace más
difícil saber qué se rompió.

Una segunda copia de la base de datos en otra zona de AWS sí la conversaría. RDS
lo permite, pero casi duplica el costo de la base. Depende de cuánto cuesta una
hora sin facturar, y eso lo sabe la empresa, no yo.

## Qué debería quedar

Un sistema que no depende de la luz de la oficina. Respaldos fuera del edificio
que ya se restauraron al menos una vez. Y la configuración escrita, para que
otra persona pueda entenderla.

También una factura mensual que antes no existía. La estimaría antes de empezar,
porque pasar a la nube no siempre sale más barato. En un caso así la razón
principal es el riesgo.

## Lo que le diría a un cliente

Si tienes un servidor en la oficina, prueba hoy tu respaldo. Restáuralo en otra
máquina y mira si el sistema abre. Eso no necesita AWS ni me necesita a mí, y es
lo que más problemas evita.
