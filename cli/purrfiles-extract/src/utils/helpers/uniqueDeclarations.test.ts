import { describe, expect, it } from 'vitest';

import { uniqueDeclarations } from './uniqueDeclarations.js';

describe('uniqueDeclarations', () => {
	it('WHEN declarations share a name THEN keeps the first declaration', () => {
		const declarations = [
			{ name: 'parse', value: 1 },
			{ name: 'build', value: 2 },
			{ name: 'parse', value: 3 },
		];

		expect(uniqueDeclarations(declarations)).toEqual([
			{ name: 'parse', value: 1 },
			{ name: 'build', value: 2 },
		]);
	});
});
