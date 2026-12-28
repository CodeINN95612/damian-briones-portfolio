---
company: MikMak (by Spins)
role: Senior Software Engineer
summary: Software de marketing y comercio para marcas.
location: Remoto · EE. UU.
start: "2025-10"
stack:
  [
    .NET,
    Vue 3,
    AWS,
    Fargate,
    MongoDB,
    MySQL,
    Redis,
    Auth0,
    OpenTofu,
    Spacelift,
    Datadog,
  ]
---

Trabajo remoto desde Ecuador para una empresa de EE. UU. Pocos meses después de
que entré, a comienzos de 2026, Spins compró MikMak.

Desde el inicio me pusieron en un proyecto nuevo, la nueva app principal para
los empleados. Reemplaza a un par de apps viejas que estaban llenas de errores y
eran difíciles de mantener. Es un monolito modular en .NET con Vue 3. Hasta
ahora hemos pasado 4 módulos de las apps viejas y agregado un par de módulos
nuevos.

El equipo es grande y yo soy parte de él. No soy el líder, pero la mayoría de
decisiones sobre esta app son mías y reviso la mayor parte de su código. En
realidad es mi responsabilidad.

### Migración de más de 100 clientes

Lideré el software para una migración de más de 100 clientes entre plataformas.
Es un módulo completo dentro de la app principal, con mucho código asíncrono y
orientado a eventos.

### Infraestructura

También manejo la infraestructura de esta app. Es sencilla pero importante:
Route 53, un ALB, Fargate, ElastiCache (Redis), S3, MongoDB y MySQL, con Auth0
para la autenticación. Todo está escrito en OpenTofu y se aplica con Spacelift.

### Biblioteca de componentes

Ahorita cada app tiene su propio estilo. Estoy a cargo de una biblioteca de
componentes compartida para arreglar eso. Estamos pasando los componentes a un
solo paquete de npm que pueda usar cualquier app.
