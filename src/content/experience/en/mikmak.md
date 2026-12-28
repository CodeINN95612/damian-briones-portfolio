---
company: MikMak (by Spins)
role: Senior Software Engineer
summary: Marketing and commerce software for brands.
location: Remote · US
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

I work fully remote from Ecuador for a US company. A few months after I joined,
in early 2026, Spins acquired MikMak.

From the start they put me on a new project, the new main app for employees. It
replaces a couple of old apps that were full of bugs and hard to maintain. It is
a .NET modular monolith with a Vue 3 UI. So far we have moved 4 modules from the
old apps and added a couple of new ones.

There is a big team and I am part of it. I am not the team lead, but most
decisions about this app are mine and I review most of its code. It is basically
my responsibility.

### Migrating more than 100 clients

I led the software for a migration of more than 100 clients between platforms.
It is a whole module inside the main app, with a lot of async and event-driven
code.

### Infrastructure

I also manage the infrastructure of this app. It is simple but important: Route
53, an ALB, Fargate, ElastiCache (Redis), S3, MongoDB and MySQL, with Auth0 for
authentication. It is all written in OpenTofu and applied through Spacelift.

### Component library

Right now each app has its own styling. I am in charge of a shared component
library to fix that. We are moving the components into one npm package that
every app can use.
