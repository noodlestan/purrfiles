import type { ModuleEntityData } from '@noodlestan/purrfiles-entities';
import { extractEntitiesFromFileSystem } from '@purrception/source-fs';
import { describe, expect, it } from 'vitest';

import { createModuleEntityExtractor } from '../createModuleEntityExtractor.js';

async function extractFixtureModules(): Promise<ModuleEntityData[]> {
	const extracted = await extractEntitiesFromFileSystem({
		rootDir: 'src/entities/Module/test/fixtures/src/',
		extractors: [createModuleEntityExtractor()],
		meta: { package: '@fixture/modules' },
	});

	return extracted.map(({ entity }) => entity as ModuleEntityData);
}

describe('Module entity extractor', () => {
	it('WHEN extracting a module with constants THEN records constant names and keeps them out of functions', async () => {
		const entities = await extractFixtureModules();
		const registry = entities.find(entity => entity.name === 'registry');

		expect(registry?.constants).toEqual(['BLOCK_TYPES', 'REGISTRY', 'ENABLED']);
		expect(registry?.functions).toEqual([]);
	});

	it('WHEN constants are extracted THEN indexes them as constant declarations in symbols.declared', async () => {
		const entities = await extractFixtureModules();
		const registry = entities.find(entity => entity.name === 'registry');
		const blockTypes = registry?.symbols.declared.BLOCK_TYPES;
		const registryConstant = registry?.symbols.declared.REGISTRY;

		expect(blockTypes).toMatchObject({
			kind: 'constant',
			node: {
				type: {
					kind: 'ref',
					ref: 'Set',
					params: [{ kind: 'primitive', primitive: 'string' }],
				},
				description: 'The set of block node types.',
			},
		});
		expect(registryConstant).toMatchObject({
			kind: 'constant',
			node: {
				type: {
					kind: 'array',
					elements: { kind: 'ref', ref: 'RegistryEntry' },
				},
			},
		});
	});

	it('WHEN a module declares an interface THEN preserves its description through extraction', async () => {
		const entities = await extractFixtureModules();
		const registry = entities.find(entity => entity.name === 'registry');
		const entry = registry?.symbols.declared.RegistryEntry;

		expect(entry).toMatchObject({
			kind: 'interface',
			node: { description: 'A registry entry.' },
		});
	});

	it('WHEN a module declares a typed arrow const THEN preserves its JSDoc through extraction', async () => {
		const entities = await extractFixtureModules();
		const parser = entities.find(entity => entity.name === 'parser');
		const createBlockParser = parser?.symbols.declared.createBlockParser;

		expect(createBlockParser).toMatchObject({
			kind: 'function',
			node: {
				kind: 'ref',
				ref: 'ParserFactory',
				description: 'Creates the block parser.',
			},
		});
	});

	it('WHEN a module declares an interface in a sibling types file THEN preserves its description', async () => {
		const entities = await extractFixtureModules();
		const parser = entities.find(entity => entity.name === 'parser');
		const options = parser?.symbols.declared.ParserOptions;

		expect(options).toMatchObject({
			kind: 'interface',
			node: { description: 'The parser options.' },
		});
	});
});
