# @n8n-dev/n8n-nodes-amazonaws-lightsail

![amazonaws-lightsail Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-lightsail.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-lightsail)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-lightsail API integrations by hand.**

Every time you connect n8n to amazonaws-lightsail, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-lightsail took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-lightsail
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-lightsail`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-lightsail API** → paste your API key
3. Drag the **amazonaws-lightsail** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (159 operations)</summary>

- Post Allocate Static Ip
- Post Attach Certificate To Distribution
- Post Attach Disk
- Post Attach Instances To Load Balancer
- Post Attach Load Balancer TLS Certificate
- Post Attach Static Ip
- Post Close Instance Public Ports
- Post Copy Snapshot
- Post Create Bucket
- Post Create Bucket Access Key
- Post Create Certificate
- Post Create Cloud Formation Stack
- Post Create Contact Method
- Post Create Container Service
- Post Create Container Service Deployment
- Post Create Container Service Registry Login
- Post Create Disk
- Post Create Disk From Snapshot
- Post Create Disk Snapshot
- Post Create Distribution
- Post Create Domain
- Post Create Domain Entry
- Post Create GUI Session Access Details
- Post Create Instance Snapshot
- Post Create Instances
- Post Create Instances From Snapshot
- Post Create Key Pair
- Post Create Load Balancer
- Post Create Load Balancer TLS Certificate
- Post Create Relational Database
- Post Create Relational Database From Snapshot
- Post Create Relational Database Snapshot
- Post Delete Alarm
- Post Delete Auto Snapshot
- Post Delete Bucket
- Post Delete Bucket Access Key
- Post Delete Certificate
- Post Delete Contact Method
- Post Delete Container Image
- Post Delete Container Service
- Post Delete Disk
- Post Delete Disk Snapshot
- Post Delete Distribution
- Post Delete Domain
- Post Delete Domain Entry
- Post Delete Instance
- Post Delete Instance Snapshot
- Post Delete Key Pair
- Post Delete Known Host Keys
- Post Delete Load Balancer
- Post Delete Load Balancer TLS Certificate
- Post Delete Relational Database
- Post Delete Relational Database Snapshot
- Post Detach Certificate From Distribution
- Post Detach Disk
- Post Detach Instances From Load Balancer
- Post Detach Static Ip
- Post Disable Add On
- Post Download Default Key Pair
- Post Enable Add On
- Post Export Snapshot
- Post Get Active Names
- Post Get Alarms
- Post Get Auto Snapshots
- Post Get Blueprints
- Post Get Bucket Access Keys
- Post Get Bucket Bundles
- Post Get Bucket Metric Data
- Post Get Buckets
- Post Get Bundles
- Post Get Certificates
- Post Get Cloud Formation Stack Records
- Post Get Contact Methods
- Post Get Container API Metadata
- Post Get Container Images
- Post Get Container Log
- Post Get Container Service Deployments
- Post Get Container Service Metric Data
- Post Get Container Service Powers
- Post Get Container Services
- Post Get Cost Estimate
- Post Get Disk
- Post Get Disk Snapshot
- Post Get Disk Snapshots
- Post Get Disks
- Post Get Distribution Bundles
- Post Get Distribution Latest Cache Reset
- Post Get Distribution Metric Data
- Post Get Distributions
- Post Get Domain
- Post Get Domains
- Post Get Export Snapshot Records
- Post Get Instance
- Post Get Instance Access Details
- Post Get Instance Metric Data
- Post Get Instance Port States
- Post Get Instance Snapshot
- Post Get Instance Snapshots
- Post Get Instance State
- Post Get Instances
- Post Get Key Pair
- Post Get Key Pairs
- Post Get Load Balancer
- Post Get Load Balancer Metric Data
- Post Get Load Balancer TLS Certificates
- Post Get Load Balancer TLS Policies
- Post Get Load Balancers
- Post Get Operation
- Post Get Operations
- Post Get Operations For Resource
- Post Get Regions
- Post Get Relational Database
- Post Get Relational Database Blueprints
- Post Get Relational Database Bundles
- Post Get Relational Database Events
- Post Get Relational Database Log Events
- Post Get Relational Database Log Streams
- Post Get Relational Database Master User Password
- Post Get Relational Database Metric Data
- Post Get Relational Database Parameters
- Post Get Relational Database Snapshot
- Post Get Relational Database Snapshots
- Post Get Relational Databases
- Post Get Static Ip
- Post Get Static Ips
- Post Import Key Pair
- Post Is Vpc Peered
- Post Open Instance Public Ports
- Post Peer Vpc
- Post Put Alarm
- Post Put Instance Public Ports
- Post Reboot Instance
- Post Reboot Relational Database
- Post Register Container Image
- Post Release Static Ip
- Post Reset Distribution Cache
- Post Send Contact Method Verification
- Post Set Ip Address Type
- Post Set Resource Access For Bucket
- Post Start GUI Session
- Post Start Instance
- Post Start Relational Database
- Post Stop GUI Session
- Post Stop Instance
- Post Stop Relational Database
- Post Tag Resource
- Post Test Alarm
- Post Unpeer Vpc
- Post Untag Resource
- Post Update Bucket
- Post Update Bucket Bundle
- Post Update Container Service
- Post Update Distribution
- Post Update Distribution Bundle
- Post Update Domain Entry
- Post Update Instance Metadata Options
- Post Update Load Balancer Attribute
- Post Update Relational Database
- Post Update Relational Database Parameters

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-lightsail docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-lightsail OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-lightsail** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-lightsail API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
