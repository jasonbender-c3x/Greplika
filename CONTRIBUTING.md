# Contributing to Greplika

Greplika is documentation-first. Start by clarifying the workflow contract, risk level, permissions, and persistence behavior before adding an adapter.

## Contribution rules

- use explicit interfaces for tools and providers;
- keep plans deterministic and serializable;
- separate model reasoning from side-effect execution;
- require approval for writes, destructive actions, billing, and external communication;
- redact credentials and personal data from logs and fixtures;
- add tests for failures as well as successful actions;
- document self-hosting and cleanup behavior.
