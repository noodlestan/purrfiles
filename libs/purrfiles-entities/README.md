# @noodlestan/purrfiles-entities

> Purrception entity types and a framework-agnostic meta service.

Browser-safe entity model and query service shared by docs consumers.

This package is part of the Purrfiles project, the shared entity-model home for Noodlestan docs sites (moved here from Art MD). Domain-specific entity kinds stay with their domains — see the repository README's _Scope and non-goals_.

## Public API

- `createMetaService(entities, options?)` — creates a framework-agnostic service for querying entities, including module and construct lookups.
- `PurrfilesEntityData`, `PurrfilesEntityPartial` — the generic entity model.
- `ModuleEntityData`, `ModuleEntityPartial`, `ModuleEntityFiles`, `createModuleEntityPartial` — the `Module` entity type; `ModuleEntityData` carries `functions`, the names of the functions declared by the module.
- `ConstructEntityData`, `ConstructEntityPartial`, `ConstructEntityFiles`, `createConstructEntityPartial` — the `construct` entity type; carries per-part data (`factory`/`parser`/`serializer`, only the parts the construct implements) plus aggregated top-level `functions` and `symbols`.
- `getEntityTypes`, `getEntityFunctions` — entity declaration helpers.

## Usage

```ts
import { createMetaService } from '@noodlestan/purrfiles-entities';

const meta = createMetaService(entities, {
  makeEntityHref: (entity, symbol) =>
    `/${entity.package}/${entity.name}${symbol ? `#${symbol}` : ''}`,
});

const module = meta.getModuleMaybe('@art-md/parser', 'parse');
const entities = meta.getEntities();
```

## Development

Make sure you read the [repository README](../../README.md) first.

### Scripts

- **$** `npm run dev` — Watch mode for development
- **$** `npm run build` — Build the library
- **$** `npm run lint` — Check formatting, lint, and type check
- **$** `npm run lint:fix` — Fix formatting and lint issues
- **$** `npm run build:clean` — Remove build artifacts
- **$** `npm run ci` — Run CI pipeline
- **$** `npm run test` — Run tests

## Copyright (c) 2026 [Noodlestan](https://noodlestan.org/).

Published under a [MIT license](https://noodlestan.mit-license.org/).
