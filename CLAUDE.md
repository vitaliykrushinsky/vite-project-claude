# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server at http://localhost:4200 (auto-reloads on changes)
npm run build      # Production build to dist/
npm run watch      # Development build with watch mode
npm test           # Run unit tests with Vitest via Angular CLI
```

For scaffolding:
```bash
ng generate component component-name   # New component (uses scss by default)
ng generate --help                     # List all available schematics
```

## Architecture

Angular 21 standalone application (no NgModules) bootstrapped via `bootstrapApplication` in `src/main.ts`.

- **`src/app/app.config.ts`** — Application-level providers (`provideRouter`, `provideBrowserGlobalErrorListeners`)
- **`src/app/app.routes.ts`** — Route definitions (currently empty, extend here)
- **`src/app/app.ts`** — Root component using Angular signals (`signal()`) for state

## Angular Coding Standards

### Components

- Do NOT set `standalone: true` in decorators — it is the default in Angular v20+
- Always set `changeDetection: ChangeDetectionStrategy.OnPush`
- Use `input()` and `output()` functions instead of `@Input()`/`@Output()` decorators
- Use `computed()` for derived state; never use `mutate()` on signals — use `update()` or `set()`
- Do NOT use `@HostBinding`/`@HostListener` — put host bindings in the `host` object of `@Component`/`@Directive`
- Do NOT use `ngClass` or `ngStyle` — use `class` and `style` bindings instead
- Prefer Reactive forms over Template-driven forms
- Use `NgOptimizedImage` for all static images (does not work for inline base64)
- Prefer inline templates for small components; use paths relative to the component TS file for external templates/styles

### Templates

- Use native control flow (`@if`, `@for`, `@switch`) — not `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the `async` pipe to handle observables
- Do not use arrow functions in templates
- Do not assume globals like `new Date()` are available in templates

### Services

- Use `providedIn: 'root'` for singleton services
- Use the `inject()` function instead of constructor injection

### TypeScript

- Avoid `any`; use `unknown` when the type is uncertain
- Prefer type inference when the type is obvious

### Accessibility

- All UI must pass AXE checks and meet WCAG AA minimums (focus management, color contrast, ARIA attributes)

## Project Conventions

- **SCSS** for all styles (configured as default in `angular.json` schematics)
- **Strict TypeScript** — `strict`, `noImplicitOverride`, `noImplicitReturns`, `strictTemplates` all enabled
- **Test files** colocated with source as `*.spec.ts`, using Vitest globals with Angular's `TestBed`
- **Prettier** configured with `printWidth: 100`, `singleQuote: true`, and angular HTML parser for templates
