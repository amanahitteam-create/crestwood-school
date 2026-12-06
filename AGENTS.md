# Crestwood School — Development Guidelines

## Project Overview

Crestwood School is a static, responsive school website developed by Amanah IT. The website must be implemented using the provided Figma design as its primary visual reference.

## Technology Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- ESLint

## Architecture

Strictly follow the existing project structure.

- `src/assets/` — Images, icons, fonts, and other design assets.
- `src/components/layouts/` — Shared layout components, including navbar, footer, and main layout.
- `src/components/ui/` — Reusable UI components.
- `src/pages/` — Page-level components.
- `src/types/` — Shared TypeScript types when necessary.
- `src/routes.tsx` — Centralized routing configuration.
- `src/App.tsx` — RouterProvider integration.
- `src/main.tsx` — Application entry point.
- `src/index.css` — Global CSS and Tailwind theme configuration.

Preserve the existing folder structure, file naming conventions, export patterns, and routing architecture.

Do not rename, relocate, or delete existing files or directories without approval.

## React and TypeScript Guidelines

- Use functional React components.
- Use TypeScript with `.tsx` and `.ts` files as appropriate.
- Follow existing naming and export conventions.
- Use properly typed component props.
- Avoid unnecessary `any` types.
- Create reusable components where genuinely beneficial.
- Avoid unnecessary abstractions and overengineering.
- Keep page components readable and maintainable.

## Routing Guidelines

- Preserve the existing `createBrowserRouter` and `RouterProvider` architecture.
- Maintain route definitions in `src/routes.tsx`.
- Preserve the existing MainLayout and Outlet structure.
- Use React Router links for internal navigation.
- Do not introduce unnecessary loaders, actions, or route guards.

## Styling Guidelines

- Use Tailwind CSS v4 as the primary styling solution.
- Use CSS-first Tailwind configuration in `src/index.css`.
- Avoid unnecessary custom CSS and inline styles.
- Define reusable design tokens for colors, typography, and spacing where appropriate.
- Ensure consistent styling across pages and components.
- Implement responsive layouts for mobile, tablet, and desktop.

## Figma Implementation

- Use the connected Figma MCP server to retrieve design context, screenshots, metadata, variables, and assets.
- Analyze the relevant Figma frames before implementation.
- Follow the provided design accurately.
- Preserve typography, colors, spacing, alignment, proportions, and visual hierarchy.
- Use original Figma assets whenever available.
- Store project-specific assets in the existing assets directory.
- Do not substitute original design assets with unrelated stock images.
- Do not introduce visual changes that are inconsistent with the approved Figma design.
- Do not modify the Figma design itself without explicit permission.

## Dependency Restrictions

- Do not install additional npm packages without approval.
- Do not introduce Redux, Zustand, Axios, or unnecessary state-management libraries.
- Do not introduce backend services, databases, authentication systems, or API integrations.
- Use React's built-in features and browser APIs where sufficient.

## Quality Standards

- Use semantic HTML.
- Follow accessibility best practices.
- Provide appropriate alternative text for meaningful images.
- Ensure keyboard-accessible navigation.
- Avoid unnecessary component duplication.
- Prevent horizontal overflow and responsive layout issues.
- Preserve existing user changes.

## Development Workflow

1. Inspect the existing project files.
2. Retrieve and analyze the relevant Figma design.
3. Identify shared layouts, reusable components, and required assets.
4. Implement the approved page or section.
5. Verify responsive behavior and visual accuracy.
6. Run lint and production build checks.
7. Report completed changes, validation results, and remaining issues.

Keep the project simple, clean, responsive, and maintainable. Follow the existing architecture rather than introducing unnecessary architectural changes.

## Code Comment Guidelines

- Write clean, self-explanatory, and readable code.
- Use meaningful variable, function, and component names instead of unnecessary comments.
- Do not add file names or file paths as comments at the top of source files.
- Do not add unnecessary file headers, decorative separators, or auto-generated comments.
- Do not comment on obvious imports, JSX elements, Tailwind classes, or straightforward logic.
- Add comments only when they explain non-obvious behavior, important decisions, or complex logic.
- Keep necessary comments concise, meaningful, and professional.
- Prefer short, single-line comments whenever sufficient.
- Avoid redundant JSDoc comments for self-explanatory components and functions.

## Git and Commit Guidelines

- Follow the Conventional Commits standard.
- Make small, atomic, and meaningful commits.
- Treat each completed feature, section, or logical change as a potential commit.
- Do not combine unrelated changes into a single commit.
- Review the relevant Git diff before requesting approval.
- Run appropriate validation checks before committing.
- Stage only files related to the approved change.
- Preserve existing user changes and unrelated uncommitted work.
- Write concise, descriptive commit messages using the imperative mood.
- Do not include unnecessary details or AI-generated attribution in commit messages.
- After completing a logical change, report the implementation, affected files, validation results, and proposed commit message.
- Always obtain explicit user approval before creating a Git commit.
- Never commit automatically without approval.
- Never push, force-push, amend commits, rewrite Git history, or discard existing changes without explicit permission.

### Commit Message Format

`type(scope): short description`

Supported commit types:

- `feat`: New feature or UI section.
- `fix`: Bug fix.
- `refactor`: Code restructuring without changing behavior.
- `style`: Code formatting or whitespace changes without affecting behavior.
- `docs`: Documentation changes.
- `chore`: Project maintenance and configuration updates.
- `perf`: Performance improvements.
- `test`: Adding or updating tests.
- `build`: Build tooling or dependency-related changes.
- `ci`: Continuous integration changes.

Use meaningful scopes such as `home`, `navbar`, `footer`, `routing`, `layout`, or `admission`.