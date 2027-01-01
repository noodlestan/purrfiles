import type { ModuleEntityData, PackageEntityData } from '@noodlestan/purrfiles-entities';
import { extractEntitiesFromFileSystem } from '@purrception/source-fs';
import { describe, expect, it } from 'vitest';

import { createModuleEntityExtractor } from '../Module/createModuleEntityExtractor.js';

import { createPackageEntityExtractor } from './createPackageEntityExtractor.js';

const PACKAGE_FIXTURE_ROOT = 'src/entities/Package/test/fixtures/src/';
const NO_CONSTANTS_FIXTURE_ROOT = 'src/entities/Package/test/fixtures/no-constants/src/';

async function extractFixturePackages(
	rootDir = PACKAGE_FIXTURE_ROOT,
): Promise<PackageEntityData[]> {
	const extracted = await extractEntitiesFromFileSystem({
		rootDir,
		extractors: [createPackageEntityExtractor()],
		meta: { package: '@art-fixture/registries' },
	});

	return extracted.map(({ entity }) => entity as PackageEntityData);
}

describe('createPackageEntityExtractor', () => {
	it('WHEN extracting a package with root constants THEN yields one package entity named constants', async () => {
		const entities = await extractFixturePackages();

		expect(entities).toHaveLength(1);
		expect(entities[0]).toMatchObject({
			type: 'package',
			name: 'constants',
			package: '@art-fixture/registries',
		});
	});

	it('WHEN root constants are extracted THEN exposes their names and declarations', async () => {
		const entities = await extractFixturePackages();
		const packageEntity = entities[0];
		const blockTypes = packageEntity?.symbols.declared.BLOCK_TYPES;
		const constructParsers = packageEntity?.symbols.declared.CONSTRUCT_PARSERS;

		expect(packageEntity?.constants).toEqual(['FACTORIES', 'CONSTRUCT_PARSERS', 'BLOCK_TYPES']);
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
		expect(constructParsers).toMatchObject({
			kind: 'constant',
			node: {
				type: {
					kind: 'array',
					elements: { kind: 'ref', ref: 'ConstructParserFactory' },
				},
			},
		});
	});

	it('WHEN module constants exist in a subdirectory THEN the package entity ignores them', async () => {
		const entities = await extractFixturePackages();
		const packageEntity = entities[0];

		expect(packageEntity?.constants).not.toContain('MODULE_CONSTANT');
		expect(packageEntity?.symbols.declared).not.toHaveProperty('MODULE_CONSTANT');
	});

	it('WHEN the package root has no constants file THEN yields no package entity', async () => {
		const entities = await extractFixturePackages(NO_CONSTANTS_FIXTURE_ROOT);

		expect(entities).toHaveLength(0);
	});

	it('WHEN composed with the module extractor THEN root constants are claimed by the package entity and module constants by the module', async () => {
		const extracted = await extractEntitiesFromFileSystem({
			rootDir: PACKAGE_FIXTURE_ROOT,
			extractors: [createModuleEntityExtractor(), createPackageEntityExtractor()],
			meta: { package: '@art-fixture/registries' },
		});
		const entities = extracted.map(({ entity }) => entity);
		const packageEntity = entities.find(entity => entity.type === 'package') as
			PackageEntityData | undefined;
		const moduleEntity = entities.find(entity => entity.type === 'module') as
			ModuleEntityData | undefined;

		expect(entities).toHaveLength(2);
		expect(packageEntity).toMatchObject({ type: 'package', name: 'constants' });
		expect(packageEntity?.constants).toEqual(['FACTORIES', 'CONSTRUCT_PARSERS', 'BLOCK_TYPES']);
		expect(moduleEntity).toMatchObject({ type: 'module', name: 'module' });
		expect(moduleEntity?.constants).toEqual(['MODULE_CONSTANT']);
	});
});
