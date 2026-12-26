# Geometry Engine

Geometry Engine is a TypeScript geometry engine and accompanying web application for constructing and manipulating geometric figures from declarative LaTeX specifications.

The project aims to bridge the gap between mathematical notation and interactive geometry. Rather than constructing a figure manually, users describe its geometric objects and relationships using familiar mathematical conventions. The engine constructs a corresponding figure, which can be manipulated while preserving the specified constraints.

## Project Goals

The initial goal is to provide:

- A parser for a geometry-oriented subset of LaTeX.
- A geometric representation of objects and their relationships, such as incidence, parallelism, perpendicularity, and equality.
- A constraint-solving system that constructs figures consistent with their specifications.
- An interactive web editor with a live SVG canvas for visualizing and manipulating figures.

Future development may extend the engine to geometric reasoning and proof construction.

The project is currently in early development.

## Architecture

The project is organized as a pnpm monorepo with two deliverables:

| Directory | Description |
| --- | --- |
| `packages/engine` | Framework-independent TypeScript package responsible for parsing, geometric representation, and constraint resolution. |
| `apps/web` | React web application providing a LaTeX editor and interactive canvas powered by the engine. |

The engine is designed to be usable independently of the web application and eventually distributed as an npm package. Parsing, geometry, and constraint resolution belong to the engine; rendering and user interaction belong to the application.

## Tech Stack

- **Engine:** TypeScript, custom lexer and parser
- **Web application:** React, Vite, Tailwind CSS
- **Editor:** CodeMirror
- **Rendering:** SVG
- **Testing:** Vitest
- **Package management:** pnpm

## Getting Started

Install dependencies from the repository root:

```sh
pnpm install
```

Start the web application's development server:

```sh
pnpm --dir apps/web dev
```

Run the engine's test suite:

```sh
pnpm --dir packages/engine exec vitest run
```
