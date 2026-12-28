---
company: CloudStudio
role: Junior Software Engineer
summary: Banking software for credit unions in Ecuador.
location: Remote · Ecuador
start: "2019-08"
end: "2023-07"
stack: [.NET, SQL, Entity Framework, DevExpress, Silverlight]
---

I started as an intern in August 2019 and they hired me about two months later.
The product was a banking system for around 30 savings and credit cooperatives
in Ecuador. It was an old .NET Framework app, it even used Silverlight.

For the first three years I was basically solving tickets: reports with
DevExpress, database maintenance and code in .NET and EF. I also gave direct
support to about ten of the cooperatives.

Some users uploaded files with millions of records, and saving them could take
30 minutes. There was an extension for EF that fixed that, but it was paid, so I
wrote my own version that saved the records in batches. It went down to about 2
minutes. For users far from the server I also added a background job.

The accounting and financial reports ran directly on the production database and
took between 5 and 10 minutes. I tuned the stored procedures and the queries,
and some went down to 30 seconds.

Some cooperatives bought the code to run the system themselves, so I trained
their teams. I did that six times.
