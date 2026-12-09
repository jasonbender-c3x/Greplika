# Greplika

Greplika is an open-source, local-first orchestration and control plane for AI-assisted work. It connects a browser workspace, coding agents, model adapters, MCP servers, CLIs, repositories, cloud accounts, and user-owned storage into visible, approval-aware workflows.

Greplika is broader than a coding agent. It is the layer that decides what should happen, which tool should do it, what permissions are required, when a person must approve, and how the result is recorded.

## Product thesis

AI should be able to help operate a real development environment without making the environment opaque. Greplika keeps files, terminals, browsers, Git, workflows, credentials, logs, costs, and deployment state visible to the user.

The project is local-first and BYOK by design. A hosted service may add synchronization or convenience, but the core workflow should remain runnable on infrastructure the user controls.

## Relationship to related projects

- **Meowstik** is the working Gemini-centered reference implementation and control-plane prototype.
- **Galatea** is a thin personal distribution and browser/Node orchestration layer.
- **Greplit** is the deployment and migration bridge for moving projects to owned infrastructure.
- **Greplika** is the broader open orchestration ecosystem that can run these clients and workflows.

## Initial feature inventory

- conversational workflow planning;
- typed workflow and approval model;
- Copilot SDK and Gemini adapters;
- MCP and CLI connector registry;
- local filesystem, terminal, browser, GitHub, Drive, and cloud nodes;
- explicit read/write/destructive/billing risk levels;
- plan preview and approval gates;
- persistent execution logs and receipts;
- memory and project context;
- local, private-server, and optional hosted modes;
- BYOK credentials and least-privilege guidance;
- exportable workflow definitions;
- plugin and provider adapter model.

## Repository map

```text
src/                  orchestration primitives
tests/                focused behavior tests
docs/proposal.md      product and technical proposal
docs/features.md      feature inventory
docs/marketing.md     marketing and community strategy
docs/self-hosting.md  local and private deployment
docs/byok.md          credential ownership model
docs/open-source-inspiration.md
docs/roadmap.md       living implementation roadmap
docs/source-material/ local IP and lineage excerpts
```

## Development

```bash
pnpm install
pnpm test
pnpm run lint
```

This first commit is a documentation-first foundation and a deliberately small workflow-plan slice. It does not claim that every connector or UI described in the papers is implemented.

## Safety model

Greplika must distinguish inspection from mutation. It should not silently send messages, purchase services, change DNS, delete files, deploy public services, or accept terms. The plan must show the action, target, credential scope, expected cost, and rollback path before approval.

## License

Greplika is intended to be released under Apache-2.0. External projects linked in the inspiration paper remain subject to their own licenses.
