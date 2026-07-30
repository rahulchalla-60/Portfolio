# Engineering Memory Platform - Project Context & Blueprint

## Project Overview
A system that parses a codebase and deployment history into a structured graph to answer: *"If I change this, what breaks, and has it broken before?"*

The initial MVP focuses purely on **Blast-Radius and Breaking-Change Risk Detection** on Pull Requests.

## Core Architecture
1. **Code Indexer:** Uses `Tree-sitter` to parse code repositories and extract `symbols` (functions, classes) and `edges` (imports, function calls).
2. **Database:** PostgreSQL (uses adjacency-list tables and Recursive CTEs for graph traversal). No complex graph/vector DBs for the MVP.
3. **Cross-Repo Bridge:** Resolves `endpoints` (e.g., REST routes, GraphQL, gRPC) to connect dependencies across different repositories.
4. **GitHub App:** Listens for `pull_request` and push webhooks. Diffs changes against the graph to compute the blast radius (touched symbols → downstream consumers).
5. **Incident Correlation:** Links past incidents (Jira/PagerDuty) to the root-cause endpoints in the graph.
6. **LLM Summarizer:** Takes the structured blast radius and past incidents, and outputs a readable GitHub PR comment (e.g., *"This change affects 6 services across 3 repos. Risk: HIGH."*).

## MVP Data Model (PostgreSQL)
*   `repos`: Connected code repositories.
*   `symbols`: Functions, classes, modules from AST.
*   `services`: Deployable units.
*   `endpoints`: API routes, event topics (the cross-repo contracts).
*   `edges`: The dependency graph (who calls/consumes whom).
*   `prs`: Analyzed pull requests.
*   `incidents` / `incident_services`: Past production issues.
*   `risk_scores`: The computed risk output for PRs.

## Solo Developer Execution Plan
*   **Phase 0:** Validate the problem with engineering leads.
*   **Phase 1:** Single-repo indexing locally (Tree-sitter + Postgres). Prove you can list callers for a given function.
*   **Phase 2:** Cross-repo graph + endpoints. Link two local repos via an API contract.
*   **Phase 3:** PR integration & risk scoring. Build the webhook listener and recursive CTE traversal. Post basic text comments.
*   **Phase 4:** Incident correlation. Add historical data and the Anthropic/OpenAI LLM formatting step.
*   **Phase 5+:** Pilots and expansion.

## Documentation Strategy
*As agreed, every time a new functionality is built, it will be documented here (or in a dedicated architecture folder) detailing:*
1.  **What it is**
2.  **How it is implemented**
3.  **Why the specific technical approach was chosen**
