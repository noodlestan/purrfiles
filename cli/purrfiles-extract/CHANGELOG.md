# CHANGELOG

## 0.0.4

### Added

- **Module constants:** `createModuleEntityExtractor` extracts exported `UPPER_SNAKE_CASE` constants from a module's `constants.ts` as `constant` declarations in `symbols.declared` and records their names in `ModuleEntityData.constants`. Derives types from annotation, `@type` JSDoc, literal inference, or `unknown`.
- **Package constants extractor:** `createPackageEntityExtractor()` extracts the package root's `constants.ts` into a `package` entity named `constants`, so package-level registries are available in meta. Add `findConstantsFile` to the file-resolution helpers.
- **Shared helper:** `uniqueDeclarations` moved to `utils/helpers` and reused by the Module, Construct, and Package extractors.

### Fixed

- **JSDoc preservation:** interface declarations and typed arrow-const functions extracted through this pipeline now carry `description`, `templateTags`, and `tags` (from `@purrception/lang-ts-extract@0.2.0`).

## 0.0.3

### Fixed

- **Qualified module names:** `createModuleEntityExtractor` now names nested modules by their root-relative path (e.g. `parser/context` vs `serializer/context`) instead of the bare directory basename, so same-named modules under different parents no longer collide in the meta index. The `module` field now carries the full parent path. Top-level module names are unchanged.

## 0.0.2

### Added

- **Construct extractor:** `createConstructEntityExtractor({ root, parts, … })` discovers construct entities by configured root (direct children only) and extracts per-part symbols; pair with the module extractor's `ignore` including the root so construct directories are claimed once, as constructs. Depends on `@noodlestan/purrfiles-entities@0.0.2`.

## 0.0.1

### Added

- **Generic module extractor:** `createModuleEntityExtractor(options?)` extracts `Module` entities from a TypeScript source tree without requiring an `index.ts`, backed by file-resolution helpers (`findIndexFile`, `findModuleEntryFile`, `findModuleSourceFiles`, `findTypesFile`, `isSourceFile`) and the `@noodlestan/purrfiles-entities` entity model.
