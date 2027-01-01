import { type ConstantDeclaration, isConstantDeclaration } from '@purrception/lang-ts';

import type { PurrfilesEntityData } from '../types.js';

type FilterFunction = (constant: ConstantDeclaration) => boolean;
type Filter = string[] | FilterFunction;

export function getEntityConstants(
	entity: PurrfilesEntityData,
	filter?: Filter,
): ConstantDeclaration[] {
	const items = Object.values(entity.symbols.declared).filter(isConstantDeclaration);

	if (Array.isArray(filter)) {
		return items.filter(item => filter.includes(item.name));
	}
	if (typeof filter === 'function') {
		return items.filter(filter);
	}

	return items;
}
