# AGENTS.md

## Project context

This repository contains "Атлас мозга" (Brain Atlas), a scientific educational web application for exploring human brain anatomy.

Before starting any task, read:
- PROJECT_BRIEF.md
- relevant files in docs/

## General rules

1. Do not implement the entire application in one task.
2. Work in small, independently verifiable steps.
3. Inspect the existing code before modifying it.
4. Preserve working functionality.
5. Do not rewrite files or architecture without a clear reason.
6. Explain significant technical decisions.
7. Do not install dependencies without explaining why they are needed.

## Scientific integrity

1. Never invent anatomical structures, segmentation data, coordinates, scientific sources or licenses.
2. Never present placeholder geometry as scientifically validated anatomy.
3. Every real anatomical structure must have a traceable source.
4. Record dataset versions, coordinate spaces, transformations and licenses.
5. Do not use data with unclear licensing in the distributable application.
6. Mark unverified descriptions and anatomical claims as needing review.
7. Do not silently mix different MNI coordinate spaces.

## Development workflow

For each task:

1. Inspect relevant files.
2. Describe the intended changes briefly.
3. Implement only the requested scope.
4. Run applicable checks.
5. Fix errors introduced by the changes.
6. Summarize modified files and test results.
7. List unresolved issues and assumptions.

## Code quality

- Use TypeScript.
- Avoid unnecessary `any`.
- Keep components modular.
- Keep scientific data separate from UI components.
- Use a shared state for structure selection.
- Handle loading and error states.
- Keep dependencies minimal.

## Data and assets

- Do not commit large raw scientific datasets.
- Keep original scientific files separate from derived assets.
- Document the origin and processing of generated models.
- Do not overwrite source data.
- Store processing scripts and reproducible parameters in the repository.

## Communication

When uncertain, ask before making scientific, licensing or architectural decisions.

Never claim that a test, data validation or license check succeeded unless it was actually performed.