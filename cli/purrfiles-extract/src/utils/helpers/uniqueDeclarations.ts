/**
 * Collapses declarations sharing the same name into a single entry.
 *
 * Function overloads yield one declaration per signature; the first one is kept
 * as the canonical declaration, mirroring how the declared symbols are indexed.
 */
export function uniqueDeclarations<T extends { name: string }>(declarations: T[]): T[] {
	const seen = new Set<string>();

	return declarations.filter(declaration => {
		if (seen.has(declaration.name)) {
			return false;
		}
		seen.add(declaration.name);
		return true;
	});
}
