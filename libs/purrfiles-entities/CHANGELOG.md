# CHANGELOG

## 0.0.3

### Added

- **Constants model:** `ModuleEntityData` carries a `constants` names list; `getEntityConstants` returns a module's `constant` declarations (array or predicate filter), and `isConstantDeclaration` from `@purrception/lang-ts` is the underlying guard.
- **Package entity kind:** `package` added to `ENTITY_TYPES`; `PackageEntityData` carries package-level `constants` declarations, with `createPackageEntityPartial` and meta-service queries `packageHasConstants` and `getPackageConstantsMaybe` (entity name `constants`).

### Changed

- **Interfaces in type lists:** `getEntityTypes` now returns `interface` declarations as well as type aliases (through `@purrception/lang-ts@0.2.0`), preserving their descriptions.

## 0.0.2

### Added

- **Construct entity kind:** `construct` added to `ENTITY_TYPES`; `ConstructEntityData` carries per-part data (`factory`/`parser`/`serializer`, present only where implemented) plus aggregated top-level `functions`/`symbols`, with `createConstructEntityPartial` and meta-service construct queries (`getPackageConstructNames`, `packageHasConstruct`, `getConstructMaybe`).

## 0.0.1

### Added

- **Entity model:** `PurrfilesEntityData` / `ModuleEntityData` types carrying `module` and `path`, and the canonical `getEntityTypes` / `getEntityFunctions` helpers for typed symbol access.
- **Meta service:** `createMetaService(entities, options?)` indexes entities by package, type, and name, exposing entity, package, and module lookups plus `resolveEntityExpression` and `resolveLink` for `{@link …}` targets (with an optional `makeEntityHref`).
