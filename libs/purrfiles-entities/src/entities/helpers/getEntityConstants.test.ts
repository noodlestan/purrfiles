import { describe, expect, it } from 'vitest';

import type { PurrfilesEntityData } from '../types.js';

import { getEntityConstants } from './getEntityConstants.js';

const declared = {
	ParserConfig: {
		at: 'src/config/types.ts',
		lang: '@purrception/lang-ts',
		name: 'ParserConfig',
		private: false,
		kind: 'type',
		node: {},
	},
	parse: {
		at: 'src/parse/parse.ts',
		lang: '@purrception/lang-ts',
		name: 'parse',
		private: false,
		kind: 'function',
		node: {},
	},
	PACKAGE_TYPES: {
		at: 'src/constants.ts',
		lang: '@purrception/lang-ts',
		name: 'PACKAGE_TYPES',
		private: false,
		kind: 'constant',
		node: {
			type: {
				kind: 'ref',
				ref: 'Set',
				params: [{ kind: 'primitive', primitive: 'string' }],
			},
		},
	},
} as unknown as PurrfilesEntityData['symbols']['declared'];

function makeEntityFixture(): PurrfilesEntityData {
	const entity = {
		type: 'module',
		name: 'parse',
		package: '@art-md/parser',
		module: undefined,
		path: 'src/parse',
		symbols: {
			imported: {},
			declared,
		},
	};

	return entity as PurrfilesEntityData;
}

describe('getEntityConstants', () => {
	it('FOR an entity it returns only constant declarations', () => {
		const entity = makeEntityFixture();
		const { PACKAGE_TYPES } = declared;

		const result = getEntityConstants(entity);

		expect(result).toEqual([PACKAGE_TYPES]);
	});

	it('FOR an entity and an array filter it returns matching constants', () => {
		const entity = makeEntityFixture();
		const { PACKAGE_TYPES } = declared;

		const result = getEntityConstants(entity, ['ParserConfig', 'PACKAGE_TYPES']);

		expect(result).toEqual([PACKAGE_TYPES]);
	});

	it('FOR an entity and a predicate filter it returns matching constants', () => {
		const entity = makeEntityFixture();
		const { PACKAGE_TYPES } = declared;

		const result = getEntityConstants(entity, item => item.name === 'PACKAGE_TYPES');

		expect(result).toEqual([PACKAGE_TYPES]);
	});
});
