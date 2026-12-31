# CHANGELOG

## 0.0.2

### Added

- **Construct extractor:** `createConstructEntityExtractor({ root, parts, … })` discovers construct entities by configured root (direct children only) and extracts per-part symbols; pair with the module extractor's `ignore` including the root so construct directories are claimed once, as constructs. Depends on `@noodlestan/purrfiles-entities@0.0.2`.

## 0.0.1

### Added

- **Generic module extractor:** `createModuleEntityExtractor(options?)` extracts `Module` entities from a TypeScript source tree without requiring an `index.ts`, backed by file-resolution helpers (`findIndexFile`, `findModuleEntryFile`, `findModuleSourceFiles`, `findTypesFile`, `isSourceFile`) and the `@noodlestan/purrfiles-entities` entity model.
