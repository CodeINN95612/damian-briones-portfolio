---
company: Logiztik Alliance Group
role: Senior Software Engineer
summary: Import and export logistics for Ecuador.
location: Remote · Ecuador
start: "2023-08"
end: "2025-08"
highlights:
  - metric: "Resets → 0"
    label: The SAP service accounting depended on froze and had to be reset by hand several times a week. A semaphore allowing one SAP login at a time fixed it for good.
  - metric: "Months → config"
    label: Connecting to a new external API used to mean a developer writing a new connector, which could take months. Now it's a new entry with the right parameters.
  - metric: "5 min → ms"
    label: Slow queries found while fixing tickets. Mostly N+1 problems, solved with temp tables, CTEs or better EF queries.
stack: [.NET, SQL, Entity Framework, Docker, SAP, Azure DevOps, Next.js]
---

I joined in August 2023 as a junior developer and was made senior soon after,
once the company saw it had misjudged my level. Logiztik handles imports and
exports to and from Ecuador. A client wants a lot of a product, a producer wants
to export it, and neither knows how to move it. Logiztik does all of that for
hundreds of exporters and clients, with millions of dollars of goods moving
daily. The systems behind it were messy.

Over time the work moved from fixing the system to shaping it. Everything ran
on premises, and I made architecture decisions there. I helped add observability
across several services, started an application gateway, split monoliths into
microservices, and brought in Docker, which the infra team and I then used for
new services. Azure Kubernetes was being discussed when I left.

My first big project was the backend of an old mobile app for clients. It was a
.NET Framework API with no architecture, hard to maintain and hard to untangle.
I moved all of it to .NET 8 with Clean Architecture, on my own with a lead
looking over the work.

Accounting used an old service that turned our financial data into something SAP
understood. It kept freezing, and IT had to reset it by hand several times a
week, sometimes several times a day, or accounting couldn't work. Our licence only
allowed one session in the database at a time, and HANA didn't release it right
away when a session logged out. So when two
operations overlapped, the second one waited for a login that never came. While
moving the service to current .NET I added a semaphore around the SAP SDK, so
only one operation is logged in at a time and the rest wait their turn. The
freezes stopped completely.

Sending invoices was a blocking operation. One click sent hundreds of invoices
and other documents and tied the user up for hours, and if one failed the whole
thing returned an error with no way to know what had gone out. I had already
written a small service that sends emails in the background with Hangfire and
reports each result through RabbitMQ. A second small service now takes the
invoices from the send button, hands them to it and updates each status from
the result. People click send and go do something else, and retry the ones that
failed. It was a small project, but part of the company's first async work.

Connecting to external APIs meant a developer writing a whole new connector each
time, and the APIs kept changing or new ones kept arriving. Most of them follow
the same standards, so I rebuilt it as parameters: URLs, auth codes and so on.
When an API arrives with a new standard, supporting it is one more implementation
of an interface (the Strategy pattern) instead of more `if`s.

Alongside all that I fixed hundreds of bugs. In my second year I was put in
charge of the ticket team, up to three people fixing bugs full time while other
teams built features. That wasn't the work I wanted to do, so I left.
