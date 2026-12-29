---
title: "An AWS bill nobody can explain"
description: "Example scenario: a made-up software shop sees its AWS bill go up without knowing why. How I would review costs, security and backups."
pubDate: 2026-12-26
category: cloud
example: true
company: "Made-up software shop"
card:
  problem: "The AWS bill doubled in a year, with almost the same clients. Nobody on the team is a specialist and nobody wants to touch anything."
  action: "I would review costs, security and backups with read-only access, and sort what I find by risk and by effort."
  result: "You should end up with a report that explains where the money goes, what the risks are and what to fix first. The changes are decided afterwards."
  diagrams: [aws-bill-before, aws-bill-after]
---

## The scenario

Imagine a software shop in Guayaquil with 15 people. It has a booking system used
by several small clinics, and it has run on AWS since the beginning. The first
developer set it up following tutorials, and since then everyone added what they
needed.

They are good developers, but none of them works on cloud full time. The AWS
account belongs to everyone, which means it belongs to nobody.

## The problem

In a year the bill went from about 900 to about 1,800 dollars a month. The
clients are almost the same. The manager asked why and nobody could answer.

There are things in the console that look unused, but nobody dares to delete
them just in case. I think that is reasonable. If you do not know what each thing
does, not touching it is the safest option.

## What I would do

### Get in without being able to break anything

I would ask for a read-only role, with access to the configuration and the
costs. No shared passwords. I cannot change anything, and when I finish the role
gets deleted.

### Costs

I would start in Cost Explorer, comparing the current month with the same one a
year ago, service by service. That usually shows where it went up.

Then I would look for the usual things:

- Disks and snapshots from machines that no longer exist.
- Test environments running at night and on weekends.
- CloudWatch logs with no expiration date. By default they are kept forever.
- Traffic going through a NAT Gateway when it does not need to, for example to
  S3.
- Instances much bigger than what they use.

I would leave commitment discounts, like Savings Plans, for the end. Committing
for a year to pay for something oversized is not saving.

### Security

I would check first what can go really wrong. If the database can be reached
from the internet. If the root user has MFA. If there are old access keys, or
keys from people who left. If an S3 bucket is public by accident.

This system holds patient data, so this matters more than the bill, even if the
bill is the reason they called me.

### Backups

I would look at what is backed up, how often and for how many days. And I would
ask when was the last time they restored one.

I cannot run that test with read-only access. I would leave it as a task for the
team, with the steps written down, or we do it together later.

## What I would not do

I would not fix things during the review, not even the obvious ones. A disk that
looks abandoned can be the only backup of something. First we confirm it with
the team.

I would not promise a percentage of savings before looking either. Maybe half of
the bill is waste, or maybe the system really needs it.

## What you should end up with

A short report the manager can read and the team can use. Each finding with what
it is, why it matters, roughly what it costs and how much work it takes to fix.
The serious risks first, then the easy savings, and at the end what can wait.

With that the company decides. Their own team can fix it, and that is fine.

## What I would tell a client

There are two things you can do today for free or almost free. Turn on MFA for
the root user, and create an alert in AWS Budgets, so the next increase reaches
you by email and not on the bill.
