# Repository Guidelines

## Project Structure & Module Organization

This repository currently contains a NestJS API in `back/ecommerce-francisco-arenas20`; no frontend is present. Application code lives in `src/`, with feature modules in `src/modules/` (auth, users, products, categories, orders, and file upload). Each feature typically groups controllers, services, repositories, DTOs, and entities. Shared configuration is in `src/config/`, middleware and decorators have their own `src/` directories, `test/` contains end-to-end tests, and `assets/` holds project assets. Run backend commands from `back/ecommerce-francisco-arenas20`.

## Build, Test, and Development Commands

Run `npm install` once in the backend directory to install dependencies.

- `npm run start:dev` starts the API in watch mode (default port 3000).
- `npm run build` compiles the NestJS application into `dist/`.
- `npm run start:prod` runs the compiled application.
- `npm test` runs Jest unit tests; `npm run test:e2e` runs the configured end-to-end suite.
- `npm run test:cov` reports Jest coverage.
- `npm run format` formats TypeScript files with Prettier. `npm run lint` runs ESLint with automatic fixes, so review its changes before committing.

## Coding Style & Naming Conventions

Use TypeScript and follow the existing NestJS patterns. Prettier and ESLint are configured; preserve the established formatting and imports. Name files by their role and feature, such as `products.service.ts`, `products.controller.ts`, and `products.dto.ts`. Unit tests use the `*.spec.ts` suffix; end-to-end tests use `*.e2e-spec.ts`. Keep feature-specific code inside its module and shared infrastructure in the corresponding common/configuration directory.

## Testing Guidelines

Jest is configured with `src` as its root and discovers `*.spec.ts` files. Add or update unit tests alongside the code under test. End-to-end tests belong in `test/` and use the repository's `test/jest-e2e.json` configuration. No coverage threshold is currently defined; run relevant tests and `npm run build` before submitting changes.

## Commit & Pull Request Guidelines

Recent history uses short, informal messages, often in Spanish (for example, `README actualizado` and `JWT Applicated`); no strict convention is established. Write concise, descriptive commit subjects that state the change. Pull requests should summarize behavior and affected modules, link related issues when available, describe configuration or database changes, and include test/build results. Add screenshots only when a change has a visual component.

## Security & Configuration

Configure database, Cloudinary, and JWT credentials through environment variables as described in the backend README. Never commit `.env` files, secrets, or production credentials. Document any new required variables and provide safe example values in setup documentation.
