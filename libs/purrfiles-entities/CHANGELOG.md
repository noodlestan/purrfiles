# CHANGELOG

## 0.0.2

### Added

- **Construct entity kind:** `construct` added to `ENTITY_TYPES`; `ConstructEntityData` carries per-part data (`factory`/`parser`/`serializer`, present only where implemented) plus aggregated top-level `functions`/`symbols`, with `createConstructEntityPartial` and meta-service construct queries (`getPackageConstructNames`, `packageHasConstruct`, `getConstructMaybe`).

## 0.0.1

### Added

- **Entity model:** `PurrfilesEntityData` / `ModuleEntityData` types carrying `module` and `path`, and the canonical `getEntityTypes` / `getEntityFunctions` helpers for typed symbol access.
- **Meta service:** `createMetaService(entities, options?)` indexes entities by package, type, and name, exposing entity, package, and module lookups plus `resolveEntityExpression` and `resolveLink` for `{@link …}` targets (with an optional `makeEntityHref`).
