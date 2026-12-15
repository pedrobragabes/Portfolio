---
title: "Getting started with a Proxmox home lab"
description: "How I set up Proxmox, split services across virtual machines and containers, and planned backups."
---

Running a home lab gave me a place to test infrastructure changes on my own hardware. Here’s how I started.

## 1. Decide what to run

Hosting personal services, studying networking and running applications for clients have different requirements. I use the workload to decide whether to prioritize memory, CPU or storage.

## 2. Set up Proxmox

1. Install Proxmox on a dedicated SSD.
2. Assign a static IP address.
3. Set up separate backup storage.
4. Enable updates and monitoring.

## 3. Split the workloads

I use virtual machines for services that need stronger isolation and LXC containers for lighter tasks. I schedule automatic backups with weekly retention.

## 4. Common mistakes

- Putting everything in one virtual machine.
- Losing track of ports and access details.
- Skipping backups.

With a separate test environment I can try changes before using them in projects.
