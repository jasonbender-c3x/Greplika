# Self-hosting Greplika

## Local installation

The local installation should run the control plane beside the user's repositories and tools. It may use SQLite or another local database, local filesystem state, Docker, and installed CLIs.

Recommended protections:

- run under a dedicated OS user;
- restrict workspace roots;
- isolate browser and build processes;
- use OS keychain or a secret manager;
- keep logs local by default;
- require approval for network and billing actions.

## Private server

A private deployment can separate:

- web/API service;
- planner and model service;
- action worker;
- browser worker;
- build sandbox;
- database;
- artifact store;
- secrets manager.

Workers should receive short-lived credentials and narrowly scoped job inputs. The API should not become an unrestricted shell gateway.

## Team deployment

Teams need SSO, project membership, policy templates, approvals, audit retention, backup/restore, and a clear data residency story. A policy should be able to deny an adapter or require two-person approval for billing and production changes.

## Hosted option

Hosted Greplika may provide collaboration and maintenance, but users must be able to export plans, workflows, logs, project context, and connector configuration. No core feature should depend on hidden proprietary state.
