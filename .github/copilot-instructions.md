# GitHub Copilot Instructions

These instructions guide GitHub Copilot's behavior across your Astro frontend project.

## Project Overview

- **Framework**: Astro
- **Type**: Frontend project
- **Purpose**: Define coding standards, architecture patterns, and development workflows

## General Guidelines

### Code Style & Conventions

- Use **TypeScript** for all code files (`.ts`, `.tsx`)
- Follow **ESLint** and **Prettier** configurations
- Use **camelCase** for variables and functions
- Use **PascalCase** for components and classes
- Use **UPPERCASE_SNAKE_CASE** for constants
- Write descriptive variable/function names (avoid single letters except in loops)
- Add JSDoc comments for functions and complex logic

### Architecture Patterns

- Organize components in `src/components/` with subfolders by feature
- Keep utilities in `src/utils/` with single-responsibility functions
- Store types/interfaces in `src/types/` or co-locate with components
- Use layout components in `src/layouts/`
- Follow the atomic design pattern where applicable

### Astro-Specific

- Use Astro components (`.astro`) for templates and page structure
- Use `.astro` components with TypeScript frontmatter
- Keep component logic minimal - move complex logic to utilities
- Use Astro props for component data
- Follow Astro best practices for SSG/SSR

## When Adding Code

1. Always check existing code patterns first
2. Write clean, maintainable code with comments
3. Add type definitions for better IDE support
4. Consider performance and bundle size
5. Follow the project's git branch naming conventions

## Additional Resources

- See `.github/instructions/` for file-specific guidelines
- See `.github/skills/` for custom development workflows
