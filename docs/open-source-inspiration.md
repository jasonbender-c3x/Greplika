# Open-source inspiration for Greplika

This paper identifies open-source projects to study and adapt ideas from. It does not copy their code or documentation. Verify current repository licenses and project terms before incorporating any implementation.

## OpenHands

OpenHands is a strong reference for self-hosted autonomous coding tasks, execution environments, and agent/tool separation. Greplika can incorporate the idea of isolated workers while keeping its own plan, approval, memory, and connector contracts.

Reference: https://github.com/All-Hands-AI/OpenHands

## Cline, Roo Code, and Kilo Code

These editor agents show how approval-oriented file edits and terminal actions can remain understandable. Greplika can generalize the diff-and-approve interaction from one editor to a multi-connector action graph.

References:

- https://github.com/cline/cline
- https://github.com/RooCodeInc/Roo-Code
- https://github.com/Kilo-Org/kilocode

## Continue and Aider

Continue demonstrates model/provider flexibility inside developer tools. Aider demonstrates a focused terminal workflow and Git-aware changes. Greplika can learn from their narrow interfaces and local-model support rather than trying to make one universal UI.

References:

- https://github.com/continuedev/continue
- https://github.com/Aider-AI/aider

## LangGraph, CrewAI, and PydanticAI

These frameworks provide useful patterns for stateful graphs, multi-agent coordination, and typed Python agent applications. Greplika should study their state and control abstractions while keeping side effects behind explicit adapters and approvals.

References:

- https://github.com/langchain-ai/langgraph
- https://github.com/crewAIInc/crewAI
- https://github.com/pydantic/pydantic-ai

## Dify, Langflow, and n8n

These projects demonstrate visual workflow composition and deployable AI automation. Greplika can incorporate inspectable workflow graphs, reusable nodes, and operator-facing observability. License and hosting restrictions must be checked before using code or offering a hosted derivative.

References:

- https://github.com/langgenius/dify
- https://github.com/langflow-ai/langflow
- https://github.com/n8n-io/n8n

## DevPod, Coder, and Dagger

DevPod and Coder are references for self-hosted or provider-neutral developer workspaces. Dagger is a reference for programmable, reproducible CI/CD. Together they suggest a useful split: Greplika orchestrates, workspace providers provision environments, and pipeline engines execute reproducible builds.

References:

- https://github.com/loft-sh/devpod
- https://github.com/coder/coder
- https://github.com/dagger/dagger

## Ideas to incorporate

- typed, inspectable action graphs;
- isolated execution workers;
- local-model and BYOK support;
- Git-aware diffs;
- provider-neutral workspace definitions;
- visual workflow inspection;
- event logs and receipts;
- self-hosted deployment;
- explicit license and capability boundaries.
