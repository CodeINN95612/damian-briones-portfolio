---
company: Logiztik Alliance Group
role: Senior Software Engineer
summary: Logística de importación y exportación para Ecuador.
location: Remoto · Ecuador
start: "2023-08"
end: "2025-08"
stack: [.NET, SQL, Entity Framework, Docker, SAP, Azure DevOps, Next.js]
---

Logiztik maneja importaciones y exportaciones desde y hacia Ecuador. Un cliente
quiere mucho de un producto, un productor quiere exportarlo, y ninguno sabe cómo
moverlo. Logiztik se encarga de todo eso para cientos de exportadores y
clientes. Te puedes imaginar cuánto trabajo es.

Entré como desarrollador junior y me subieron a senior poco después.

### El servicio de SAP que se congelaba

Contabilidad usaba un servicio viejo para enviar nuestros datos financieros a
SAP. Se congelaba seguido, y TI tenía que reiniciarlo a mano varias veces por
semana, a veces varias veces al día. Si no, contabilidad no podía trabajar.

Lo que pasaba es que nuestra licencia solo permitía una sesión en la base de
datos a la vez, y HANA no la liberaba apenas alguien hacía logout. Entonces,
cuando dos operaciones se cruzaban, la segunda esperaba un login que nunca
llegaba. Agregué un semáforo para que solo una operación esté conectada a la vez
y el resto espere su turno. Después de eso funcionó por lo menos un año sin
reinicios.

### Enviar facturas tomaba horas

El usuario le daba a enviar y se quedaba bloqueado durante horas hasta que salía
todo. Eran cientos de facturas y otros documentos. Si uno fallaba, no había
forma de saber cuáles ya se habían enviado.

Pasé el envío a segundo plano con dos servicios pequeños, usando Hangfire y
RabbitMQ. Después de eso la gente podía darle a enviar, irse a hacer otra cosa y
reintentar solo los que fallaron. Fue un proyecto pequeño, pero la empresa
recién empezaba con el trabajo asíncrono.

### Conexión con APIs externas

Por cada API nueva, un desarrollador tenía que escribir un conector completo, y
eso podía tomar meses. La mayoría de esas APIs sigue los mismos estándares, así
que lo rehíce con parámetros: URLs, códigos de autenticación y cosas así. Si ya
soportábamos el estándar, una API nueva era solo una entrada más.

### Otras cosas

Pasé el backend de una app móvil antigua de .NET Framework a .NET 8. También
separé monolitos en microservicios y traje Docker.

Y corregí cientos de errores. Algunos eran consultas que tomaban 5 minutos y
bajaron a milisegundos. La mayoría de las veces era solo un N+1.

En mi segundo año me pusieron a cargo del equipo de tickets, hasta tres personas
corrigiendo errores a tiempo completo. Ese no era el trabajo que quería hacer,
así que me fui.
