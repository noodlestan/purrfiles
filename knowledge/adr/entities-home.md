# Entities Home

**Purpose:** Decisions about where Noodlestan entity kinds, the meta service, and the extractors live — in particular whether this repository is the permanent single home for all Noodlestan entities.

## Decision: One Temporary Home in Purrfiles

**Status:** Adopted (temporary — must be revised, see Consequences)

**Context:** Two domains model documentation entities. No-comply owns a seven-kind model (`Component`, `Context`, `Controller`, `Mixin`, `Module`, `Provider`, `Service`) in its own meta packages, with per-package extract composition. The Art MD docs site needed the generic subset — the `module` kind, the shared entity shape, the meta service, and extraction tooling — so that subset was transplanted here as `@noodlestan/purrfiles-entities` and `@noodlestan/purrfiles-extract` (framework-agnostic by design). The Art MD `construct` kind (a directory-discovered aggregate entity with `factory`/`parser`/`serializer` parts) was then added here as a config-driven generic mechanism. The open question is whether this repository becomes the permanent single home for all Noodlestan entities from every domain, or whether domain kinds belong in domain layers (for example a future `art-meta`) over a generic base.

**Decision:** For now, this repository is the single home for the shared entity model (`module`, `construct`), the meta service, and the extraction tooling used by Noodlestan docs sites. Domain-specific entity kinds stay with their domains: no-comply's kinds remain in no-comply's meta packages, and no wholesale migration of them here is planned or decided. Art-specific _composition_ (extraction roots, part names, pipeline wiring) lives in each consuming package's extract scripts, not in the generic packages. One generic `module` kind serves both the no-comply nested case (sibling entities owned via their `module` field) and simple packages (the module owns its own symbols); no second module type is introduced.

**Consequences:** One pipeline, one meta service, and no new repository or pins per domain — at the cost of this repository accreting concepts from several domains (naming and scope confusion is the known symptom). This arrangement is temporary and **must be revised** when any of these triggers fire:

- A second art-specific kind family appears → extract an art-domain layer (`art-meta`) over the generic base here, instead of growing this repository's scope.
- A no-comply migration is actually decided → move kind-by-kind with no-comply depending on the generic kinds here; domain kinds stay domain-owned. The known delta to reconcile then is `helpers` (no-comply) vs `functions` (here) on the module entity, plus the corresponding docs-page updates in no-comply.
- Genericity is compromised — domain specifics (imports, concepts, release cadence) leak into the generic model, service, or extractors → split along the generic/domain line at that point.

Planning artefacts must not assume this home is permanent.
