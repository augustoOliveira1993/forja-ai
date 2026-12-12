# Napkin Runbook

## Curation Rules
- Re-prioritize on every read.
- Keep recurring, high-value notes only.
- Max 10 items per category.
- Each item includes date + "Do instead".

## Execution & Validation
1. **[2026-12-11] Define feature artifacts before implementation.**
   Do instead: write the specification, technical plan, ordered tasks, and observable acceptance criteria before editing implementation code.
2. **[2026-12-11] Validate changed work with focused evidence.**
   Do instead: run the applicable automated tests, lint, typecheck, and build for the current feature, and record results in progress notes.

## Shell & Command Reliability
1. **[2026-12-11] Locate symbols and files before reading source.**
   Do instead: use `rg` to identify relevant paths and symbols, then read only the necessary excerpts.

## Domain Behavior Guardrails
1. **[2026-12-11] Keep framework implementation aligned to its official plan.**
   Do instead: treat `docs/development/forja-ai-plano-diretor.md` and `docs/development/forja-ai-prompt-codex.md` as authoritative, and finish the current phase before starting a later one.

## User Directives
1. **[2026-12-11] Preserve the Forja AI SDD framework's independence and portability.**
   Do instead: build the framework as its own extensible, multiplatform system with integrations for multiple AI agents.
