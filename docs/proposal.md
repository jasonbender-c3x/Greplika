# Greplika proposal

## Executive summary

Greplika is a user-controlled orchestration layer for AI-assisted software work. It gives an agent a real workspace while preserving the boundaries that make the workspace trustworthy: explicit tools, typed plans, approval gates, credential ownership, logs, costs, and rollback.

It is not another model and not merely another chat interface. Greplika is the control plane between human intent and provider capabilities.

## Problem

An AI model can describe a solution but cannot safely deliver it without access to files, terminals, browsers, repositories, cloud APIs, and project state. Existing products often combine those capabilities into a hosted service whose internal choices are difficult to inspect or reproduce.

Users need a system that can:

- understand a project;
- plan a multi-step task;
- select the right tool;
- ask for approval at the right boundary;
- execute locally or through a user-owned provider;
- preserve logs and artifacts;
- recover from failure;
- export the workflow.

## Core architecture

```text
Human intent
    -> context and memory
    -> workflow planner
    -> typed action graph
    -> permission/cost/risk review
    -> approval gate
    -> connector runtime
    -> observable execution
    -> receipt, memory, and next-step state
```

### Context layer

Context is assembled from the active project, repository, selected files, recent messages, durable memory, and connector capabilities. It must be bounded and inspectable.

### Planner

The planner produces serializable actions rather than directly performing arbitrary side effects. Actions identify the connector, parameters, risk, expected outputs, and dependencies.

### Runtime

The runtime executes actions through adapters for local processes, MCP servers, GitHub, Google services, browsers, Docker, SSH, and cloud providers. Each adapter advertises capabilities and credential requirements.

### Observability

Every action has a start event, inputs with secrets redacted, result or error, duration, and receipt. The user can inspect the graph and replay safe read operations.

## Approval model

- **read:** inspect files, repository metadata, or public information;
- **write:** edit files, create branches, upload artifacts, or change configuration;
- **destructive:** delete files, records, DNS entries, or infrastructure;
- **billing:** create or change paid resources;
- **external communication:** send email, SMS, public posts, or invitations.

Risk is not a replacement for user judgment. It is a consistent prompt for the human decision.

## Deployment modes

1. **Personal local:** one process, local state, local tools.
2. **Private server:** isolated API, worker, database, object store, and secret manager.
3. **Team-hosted:** shared identity, project state, audit history, and policy.
4. **Optional hosted service:** synchronization, monitoring, connector updates, and collaboration.

The first three modes are first-class. Hosted convenience must not make the core unusable elsewhere.

## Non-goals

- hiding provider costs;
- bundling user credentials into a central service;
- bypassing provider safety controls or terms;
- claiming the system is autonomous when approval is required;
- copying third-party code or treating inspiration as ownership.

## Success criteria

- workflows are exportable and reproducible;
- users can see why a tool was selected;
- secrets never appear in plan text or logs;
- dangerous actions cannot occur without an explicit approval boundary;
- failures leave enough evidence to diagnose and retry;
- a local installation remains useful without a subscription.
