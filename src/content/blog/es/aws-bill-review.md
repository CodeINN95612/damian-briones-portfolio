---
title: "Una factura de AWS que nadie sabe explicar"
description: "Escenario de ejemplo: una casa de software ficticia ve subir su factura de AWS sin saber por qué. Cómo revisaría costos, seguridad y respaldos."
pubDate: 2026-12-26
category: cloud
example: true
company: "Casa de software ficticia"
card:
  problem: "La factura de AWS se duplicó en un año, con casi los mismos clientes. Nadie en el equipo es especialista y nadie quiere tocar nada."
  action: "Revisaría costos, seguridad y respaldos con acceso de solo lectura, y ordenaría lo que encuentre por riesgo y por esfuerzo."
  result: "Al final deberías tener un informe que explica en qué se va el dinero, qué riesgos hay y qué arreglar primero. Los cambios se deciden después."
  diagrams: [aws-bill-before, aws-bill-after]
---

## El escenario

Imagina una casa de software de 15 personas en Guayaquil. Tiene un sistema de
reservas que usan varias clínicas pequeñas, y corre en AWS desde el inicio. Lo
montó el primer desarrollador siguiendo tutoriales, y desde entonces cada quien
agregó lo que necesitaba.

Son buenos desarrolladores, pero ninguno se dedica a la nube. La cuenta de AWS es
de todos, es decir de nadie.

## El problema

En un año la factura pasó de unos 900 a unos 1.800 dólares al mes. Los clientes
son casi los mismos. El gerente preguntó por qué y nadie supo responder.

Hay cosas en la consola que parecen no usarse, pero nadie se anima a borrarlas
por si acaso. Me parece razonable. Sin saber qué hace cada cosa, no tocar nada es
lo más seguro.

## Qué haría

### Entrar sin poder romper nada

Pediría un rol de solo lectura, con acceso a la configuración y a los costos.
Sin contraseñas compartidas. No puedo cambiar nada, y cuando termino el rol se
borra.

### Los costos

Empezaría en Cost Explorer, comparando el mes actual con el de hace un año,
servicio por servicio. Ahí normalmente se ve en qué parte subió.

Después buscaría lo de siempre:

- Discos y snapshots de máquinas que ya no existen.
- Ambientes de prueba encendidos de noche y los fines de semana.
- Logs de CloudWatch sin fecha de expiración. Por defecto se guardan para
  siempre.
- Tráfico que pasa por un NAT Gateway sin necesidad, por ejemplo hacia S3.
- Instancias mucho más grandes de lo que usan.

Los descuentos por compromiso, como los Savings Plans, los dejaría para el final.
Comprometerse por un año a pagar algo que está sobredimensionado no es ahorrar.

### La seguridad

Revisaría primero lo que puede salir muy mal. Si la base de datos se puede
alcanzar desde internet. Si el usuario root tiene MFA. Si hay llaves de acceso
viejas, o de gente que ya no está. Si algún bucket de S3 es público sin querer.

En este sistema hay datos de pacientes, así que esto pesa más que la factura,
aunque me hayan llamado por la factura.

### Los respaldos

Vería qué se respalda, cada cuánto y por cuántos días. Y preguntaría cuándo fue
la última vez que restauraron uno.

Con solo lectura no puedo hacer esa prueba. La dejaría como tarea para el equipo,
con los pasos escritos, o la hacemos juntos después.

## Lo que no haría

No arreglaría cosas durante la revisión, ni las obvias. Un disco que parece
abandonado puede ser el único respaldo de algo. Primero se confirma con el
equipo.

Tampoco prometería un porcentaje de ahorro antes de mirar. Puede que la mitad de
la factura sobre, o puede que el sistema de verdad necesite eso.

## Qué debería quedar

Un informe corto que el gerente pueda leer y el equipo pueda usar. Cada hallazgo
con lo que es, por qué importa, cuánto cuesta más o menos y cuánto trabajo es
arreglarlo. Primero los riesgos graves, después los ahorros fáciles y al final
lo que puede esperar.

Con eso la empresa decide. Lo puede arreglar su propio equipo, y está bien.

## Lo que le diría a un cliente

Hoy mismo puedes hacer dos cosas gratis o casi gratis. Activa MFA en el usuario
root y crea una alerta en AWS Budgets, para que la próxima subida te llegue por
correo y no en la factura.
