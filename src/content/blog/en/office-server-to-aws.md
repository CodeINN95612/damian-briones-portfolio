---
title: "From the office server to AWS, in stages"
description: "Example scenario: a made-up distributor runs its whole system on a server in the office. How I would plan the move to AWS, stage by stage."
pubDate: 2026-12-27
category: cloud
example: true
company: "Made-up distributor"
card:
  problem: "Inventory and invoicing run on a single server in the office. If the power goes out or a disk fails, the company cannot sell."
  action: "I would get the backups out of the office first. Then I would build a copy on AWS, test it with the users, and only then make the switch."
  result: "You should end up with the system out of the office, backups that have been restored at least once, and a way back if something goes wrong."
---

## The scenario

Imagine a distributor in Quito with 40 people and two warehouses. Its own system
handles inventory, orders and invoicing. It is a .NET web app with a PostgreSQL
database, and all of it runs on one server in the office.

A developer who no longer works there set it up. The current team knows how to
use it and make small changes, but nobody has had to install it from scratch.

## The problem

If the office loses power or internet, the warehouses cannot invoice. The backup
is a nightly copy to an external disk plugged into the same server. Nobody has
tried to restore it.

So there are two different risks. The first is being without the system for a
few hours. The second is losing the data, and that one is much worse.

## What I would do

### Backups first

This does not wait for the migration. I would send a daily copy of the database
and the files to S3, with versioning, so something deleted by mistake can be
recovered.

Then I would restore that copy on another machine. Until we do that we do not
know if the backup works. It also tells us how long a restore takes, and that
number matters the day we really need it.

### Find out what is there

I would list everything running on that server: the app, scheduled tasks, shared
folders, printers, integrations. A server that has been in an office for years
almost always has something nobody mentioned. I would rather find it then than
on the day of the switch.

### Build the copy on AWS

For this size I would keep it simple:

- The app on an EC2 instance.
- The database on RDS, in a private network, with automatic backups.
- The files in S3.
- All of it written in OpenTofu, so it can be created again and does not depend
  on what one person remembers.

I would load a copy of the data and ask a few people from each warehouse to work
on it for a while, doing their usual tasks. I would also measure if it feels
slower, because now every click goes out to the internet.

### The switch

I would do it on a weekend. Stop the old system, take the last copy, restore it
on AWS, check it, and change the address the users go to.

There is some downtime, and I prefer to say so from the start. The restore test
tells us more or less how long it will be, so people can be told in advance.

The old server stays off but untouched for a few weeks. If something goes wrong
on Monday we can go back, although whatever was recorded on AWS would have to be
moved over. That is why the decision to go back is made early, not on Thursday.

## What I would leave out

Kubernetes, to start with. It is too much for a single app and someone would
have to maintain it.

I would not move to containers in the same project either. I like them and they
are probably the next step, but changing where it runs and how it runs at the
same time makes it harder to know what broke.

A second copy of the database in another AWS zone is worth a conversation. RDS
supports it, but it almost doubles the cost of the database. It depends on how
much an hour without invoicing costs, and the company knows that, not me.

## What you should end up with

A system that does not depend on the power in the office. Backups outside the
building that have been restored at least once. And the setup written down, so
someone else can understand it.

Also a monthly bill that was not there before. I would estimate it before
starting, because moving to the cloud is not always cheaper. In a case like this
the main reason is the risk.

## What I would tell a client

If you have a server in the office, test your backup today. Restore it on
another machine and see if the system opens. That does not need AWS and it does
not need me, and it is what avoids the most problems.
