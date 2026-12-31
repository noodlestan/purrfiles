# CHANGELOG

## 0.0.3

### Fixed

- **Qualified module names:** `createModuleEntityExtractor` now names nested modules by their root-relative path (e.g. `parser/context` vs `serializer/context`) instead of the bare directory basename, so same-named modules under different parents no longer collide in the meta index. The `module` field now carries the full parent path. Top-level module names are unchanged.

## 0.0.2

### Added

- **Construct extractor:** `createConstructEntityExtractor({ root, parts, … })` discovers construct entities by configured root (direct children only) and extracts per-part symbols; pair with the module extractor's `ignore` including the root so construct directories are claimed once, as constructs. Depends on `@noodlestan/purrfiles-entities@0.0.2`.

## 0.0.1

### Added

- **Generic module extractor:** `createModuleEntityExtractor(options?)` extracts `Module` entities from a TypeScript source tree without requiring an `index.ts`, backed by file-resolution helpers (`findIndexFile`, `findModuleEntryFile`, `findModuleSourceFiles`, `findTypesFile`, `isSourceFile`) and the `@noodlestan/purrfiles-entities` entity model.
