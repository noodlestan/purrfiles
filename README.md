# Purrfiles

> Define entity model and provide shared extraction tooling.

Home of meta service, entity models, and the extraction tooling shared by Noodlestan docs sites.

**Keywords:** metadata, extraction, entities, purrception, governance.

## Packages

| Package                          | Path                       |
| -------------------------------- | -------------------------- |
| `@noodlestan/purrfiles-entities` | `libs/purrfiles-entities/` |
| `@noodlestan/purrfiles-extract`  | `cli/purrfiles-extract/`   |

Both move here from Art MD with their records and knowledge intact.

## Scope and non-goals

This repository is the shared home for the _generic_ entity model, meta service, and extraction tooling used by Noodlestan docs sites: the `module` kind, the `construct` kind (a config-driven aggregate entity for packages that organise code as constructs with `factory`/`parser`/`serializer` parts), and their extractors.

Domain-specific entity kinds do **not** live here. No-comply's kinds (`Component`, `Controller`, `Mixin`, `Provider`, `Service`, `Context`) remain in no-comply's own meta packages; only the generic subset (module pattern, shared entity shape, meta service) was transplanted here. A wholesale migration of no-comply entities into this repository is neither planned nor decided — see [Entities Home](knowledge/adr/entities-home.md), which also records that this single-home arrangement is temporary and must be revised when a second art-specific kind family appears or a migration is actually decided.

## The `module` entity: here vs no-comply

One generic `module` kind serves both shapes; there is deliberately no second module type.

- **Here (Art MD sites):** a module page owns its own symbols — `ModuleEntityData.functions` plus its types — and there are no sibling entity kinds pointing at it.
- **No-comply:** a module owns sibling entities through their `module` field (components, controllers, … listed on the module page), and `ModuleEntityData` carries the owned names as `helpers` instead of `functions`.

The container shape and the meta-service ownership query (`getModuleEntities`) are the same in both. If no-comply ever adopts this package's module, the reconciliation is renaming `helpers` → `functions` and updating its docs pages accordingly — not forking the kind.

## Development

### Scripts

- **$** `npm run lint` — Check formatting across the repository.
- **$** `npm run ci` — Run root lint and every package's CI.
- **$** `npm run peer:check` — Enforce Noodlestan Commons conventions.

## License

MIT License

Copyright (c) 2026 Noodlestan https://noodlestan.org/

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
