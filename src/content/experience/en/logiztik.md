---
company: Logiztik Alliance Group
role: Senior Software Engineer
summary: Import and export logistics for Ecuador.
location: Remote · Ecuador
start: "2023-08"
end: "2025-08"
stack: [.NET, SQL, Entity Framework, Docker, SAP, Azure DevOps, Next.js]
---

Logiztik handles imports and exports to and from Ecuador. A client wants a lot
of a product, a producer wants to export it, and neither knows how to move it.
Logiztik does all of that for hundreds of exporters and clients. You can imagine
how much work that is.

I joined as a junior developer and they made me senior soon after.

### The SAP service that kept freezing

Accounting used an old service to send our financial data to SAP. It kept
freezing, and IT had to reset it by hand several times a week, sometimes several
times a day. If they did not, accounting could not work.

What was happening is that our licence only allowed one session in the database
at a time, and HANA did not release it right away after a logout. So when two
operations overlapped, the second one waited for a login that never came. I
added a semaphore so only one operation is logged in at a time and the rest wait
their turn. After that it ran for at least a year with no resets.

### Sending invoices took hours

The user clicked send and was blocked for hours until everything went out. That
was hundreds of invoices and other documents. If one failed, there was no way to
know which ones had been sent.

I moved the sending to the background with two small services, using Hangfire
and RabbitMQ. After that, people could click send, go do something else and
retry only the ones that failed. It was a small project, but the company was
just starting with async work.

### Connecting to external APIs

Every new API meant a developer writing a whole new connector, and that could
take months. Most of those APIs follow the same standards, so I rebuilt it with
parameters: URLs, auth codes and so on. If we already supported the standard, a
new API was just a new entry.

### Other things

I moved the backend of an old mobile app from .NET Framework to .NET 8. I also
split monoliths into microservices and brought in Docker.

And I fixed hundreds of bugs. Some were queries that took 5 minutes and went
down to milliseconds. Most of the time it was just an N+1.

In my second year they put me in charge of the ticket team, up to three people
fixing bugs full time. That was not the work I wanted to do, so I left.
