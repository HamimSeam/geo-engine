# AGENTS.md

## Overview

Geometry Engine is a geometry engine and accompanying web application
for constructing and manipulating geometric figures from declarative LaTeX specifications.

Deliverables:

- A web application for direct user interaction with the tool.
- An `npm` package shipping the LaTeX parser and geometric modules.

## Architecture

- `apps/` contains application deliverables.
  - `apps/web/` contains the web application.
- `packages/` contains package deliverables.
  - `packages/engine/` contains the core parsing and geometric functionality.
- Each deliverable's main code is in its `src/` directory.
- Packages may optionally have a `tests/` directory.
- Organize each deliverable's `src/` directory by feature.
  or functional responsibility as appropriate.

## Development Guidelines

- The engine must remain independent of UI frameworks and browser-specific APIs.
- Use a custom parser for geometric specifications.
- The web application consumes the engine through its public API.
- The engine must not depend on application-layer code.
- Defer the design and implementation of core parsing logic
  and geometric algorithms to the developer unless explicitly
  requested otherwise.
- When working on such functionality, prioritize guidance,
  design discussion, and code review over direct implementation.
- Use `.css` files for global styles. Else, use Tailwind.

## Engineering Philosophy

- Minimize external dependencies. Introduce libraries when
  they provide meaningful engineering benefits relative to
  their added complexity.
- Avoid implementing functionality beyond prompted instructions.
- Keep implementations simple, constrained, and easily interpretable.

## Tech Stack

- Language: TypeScript
- Frontend: React, Tailwind CSS
- Build tooling: Vite
- Package manager: pnpm
- Monorepo tooling: pnpm workspaces

## Conflict Resolution

- Flag conflicting instructions or proposed changes that
  violate established architectural constraints.
- Request clarification before proceeding when resolving
  such conflicts requires a significant design decision.
