import { describe, expect, it, vi } from 'vitest';

import type {
	ConstructEntityData,
	ModuleEntityData,
	PackageEntityData,
	PurrfilesEntityData,
} from './entities/index.js';

import { createMetaService } from './index.js';

function makeModuleEntityFixture(overrides: Partial<ModuleEntityData> = {}): ModuleEntityData {
	const entity = {
		type: 'module',
		name: 'parse',
		package: '@art-md/parser',
		module: undefined,
		path: 'src/parse',
		constants: [],
		functions: ['parse'],
		symbols: { imported: {}, declared: {} },
		...overrides,
	} as ModuleEntityData;

	return entity;
}

function makePackageEntityFixture(overrides: Partial<PackageEntityData> = {}): PackageEntityData {
	const entity = {
		type: 'package',
		name: 'constants',
		package: '@art-md/constructs',
		module: undefined,
		path: 'src',
		constants: ['FACTORIES'],
		symbols: { imported: {}, declared: {} },
		...overrides,
	} as PackageEntityData;

	return entity;
}

function makeConstructEntityFixture(
	overrides: Partial<ConstructEntityData> = {},
): ConstructEntityData {
	const entity = {
		type: 'construct',
		name: 'FieldBlock',
		package: '@art-md/constructs',
		module: undefined,
		path: 'src/constructs/FieldBlock',
		parts: {
			factory: { functions: ['createFieldBlock'], symbols: { imported: {}, declared: {} } },
			parser: { functions: ['createFieldBlockParser'], symbols: { imported: {}, declared: {} } },
			serializer: {
				functions: ['createFieldBlockToMdast'],
				symbols: { imported: {}, declared: {} },
			},
		},
		functions: ['createFieldBlock', 'createFieldBlockParser', 'createFieldBlockToMdast'],
		symbols: { imported: {}, declared: {} },
		...overrides,
	} as ConstructEntityData;

	return entity;
}

const parseEntity = makeModuleEntityFixture();
const parseHelperEntity = makeModuleEntityFixture({
	name: 'parseHelper',
	module: 'parse',
	path: 'src/parse/helpers',
});
const indexEntity = makeModuleEntityFixture({
	name: 'index',
	path: 'src',
});
const serializeEntity = makeModuleEntityFixture({
	name: 'serialize',
	package: '@art-md/serializer',
	path: 'src/serialize',
});
const entities = [parseEntity, parseHelperEntity, indexEntity, serializeEntity];

describe('createMetaService', () => {
	it('FOR getEntities returns a copy of the entities', () => {
		const service = createMetaService(entities);

		const result = service.getEntities();

		expect(result).toEqual(entities);
		expect(result).not.toBe(entities);
	});

	it('FOR getPackageNames returns unique package names', () => {
		const service = createMetaService(entities);

		const result = service.getPackageNames();

		expect(result).toEqual(['@art-md/parser', '@art-md/serializer']);
	});

	it('FOR hasPackage checks whether a package is indexed', () => {
		const service = createMetaService(entities);

		expect(service.hasPackage('@art-md/parser')).toBe(true);
		expect(service.hasPackage('@art-md/unknown')).toBe(false);
	});

	it('FOR getPackageModuleNames returns module names for a package', () => {
		const service = createMetaService(entities);

		const result = service.getPackageModuleNames('@art-md/parser');

		expect(result).toEqual(['parse', 'parseHelper', 'index']);
	});

	it('FOR packageHasModule checks whether a module belongs to a package', () => {
		const service = createMetaService(entities);

		expect(service.packageHasModule('@art-md/parser', 'parse')).toBe(true);
		expect(service.packageHasModule('@art-md/parser', 'unknown')).toBe(false);
	});

	it('FOR getModuleMaybe returns the module or undefined', () => {
		const service = createMetaService(entities);

		expect(service.getModuleMaybe('@art-md/parser', 'parse')).toBe(parseEntity);
		expect(service.getModuleMaybe('@art-md/parser', 'unknown')).toBeUndefined();
	});

	it('FOR getModuleEntities returns entities belonging to a module', () => {
		const service = createMetaService(entities);

		const result = service.getModuleEntities('@art-md/parser', 'parse');

		expect(result).toEqual([parseHelperEntity]);
	});

	it('FOR getEntityMaybe returns the entity or undefined', () => {
		const service = createMetaService(entities);

		expect(service.getEntityMaybe('@art-md/parser', 'module', 'parse')).toBe(parseEntity);
		expect(service.getEntityMaybe('@art-md/parser', 'module', 'unknown')).toBeUndefined();
	});

	it('FOR getEntity returns the entity or throws when unknown', () => {
		const service = createMetaService(entities);

		expect(service.getEntity('@art-md/parser', 'module', 'parse')).toBe(parseEntity);
		expect(() => service.getEntity('@art-md/parser', 'module', 'unknown')).toThrow(
			'Unknown entity @art-md/parser/unknown of type module.',
		);
	});

	it('FOR resolveEntityExpression matches package, type, and name', () => {
		const service = createMetaService(entities);

		expect(service.resolveEntityExpression('@art-md/parser:module:parse')).toBe(parseEntity);
	});

	it('FOR resolveEntityExpression matches type and name', () => {
		const service = createMetaService(entities);

		expect(service.resolveEntityExpression('module:parse')).toBe(parseEntity);
	});

	it('FOR resolveEntityExpression matches package and name', () => {
		const service = createMetaService(entities);

		expect(service.resolveEntityExpression('@art-md/parser:parse')).toBe(parseEntity);
	});

	it('FOR resolveEntityExpression matches name only', () => {
		const service = createMetaService(entities);

		expect(service.resolveEntityExpression('serialize')).toBe(serializeEntity);
	});

	it('FOR resolveEntityExpression warns and returns undefined when unknown', () => {
		const service = createMetaService(entities);
		const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

		const result = service.resolveEntityExpression('unknown');

		expect(result).toBeUndefined();
		expect(warnSpy).toHaveBeenCalledWith('Could not resolve link for "unknown"');
		warnSpy.mockRestore();
	});

	it('FOR resolveLink returns text as-is when makeEntityHref is missing', () => {
		const service = createMetaService(entities);

		const result = service.resolveLink('@art-md/parser:module:parse');

		expect(result).toEqual(['@art-md/parser:module:parse', '@art-md/parser:module:parse']);
	});

	it('FOR resolveLink builds an href using makeEntityHref', () => {
		const makeEntityHref = (entity: PurrfilesEntityData) =>
			`/entities/${entity.package}/${entity.name}`;
		const service = createMetaService(entities, { makeEntityHref });

		const result = service.resolveLink('@art-md/parser:module:parse');

		expect(result).toEqual(['parse', '/entities/@art-md/parser/parse']);
	});

	it('FOR resolveLink builds an href for an entity symbol', () => {
		const makeEntityHref = (_entity: PurrfilesEntityData, symbol?: string) => `/symbol/${symbol}`;
		const service = createMetaService(entities, { makeEntityHref });

		const result = service.resolveLink('@art-md/parser:module:parse#parseConfig');

		expect(result).toEqual(['parseConfig', '/symbol/parseConfig']);
	});

	it('FOR resolveLink returns undefined when the entity cannot be resolved', () => {
		const makeEntityHref = () => '/entities';
		const service = createMetaService(entities, { makeEntityHref });

		const result = service.resolveLink('unknown');

		expect(result).toBeUndefined();
	});

	it('FOR createMetaService throws when entities are duplicated', () => {
		const duplicate = makeModuleEntityFixture();
		const duplicated = [...entities, duplicate];

		expect(() => createMetaService(duplicated)).toThrow('Duplicate entity parse of type module.');
	});

	it('FOR getPackageConstructNames returns construct names for a package', () => {
		const fieldBlock = makeConstructEntityFixture();
		const tag = makeConstructEntityFixture({
			name: 'Tag',
			path: 'src/constructs/Tag',
			parts: { factory: { functions: ['createTag'], symbols: { imported: {}, declared: {} } } },
			functions: ['createTag'],
		});
		const service = createMetaService([...entities, fieldBlock, tag]);

		expect(service.getPackageConstructNames('@art-md/constructs')).toEqual(['FieldBlock', 'Tag']);
		expect(service.getPackageConstructNames('@art-md/parser')).toEqual([]);
	});

	it('FOR packageHasConstruct checks whether a construct belongs to a package', () => {
		const service = createMetaService([...entities, makeConstructEntityFixture()]);

		expect(service.packageHasConstruct('@art-md/constructs', 'FieldBlock')).toBe(true);
		expect(service.packageHasConstruct('@art-md/constructs', 'unknown')).toBe(false);
	});

	it('FOR getConstructMaybe returns the construct or undefined', () => {
		const fieldBlock = makeConstructEntityFixture();
		const service = createMetaService([...entities, fieldBlock]);

		expect(service.getConstructMaybe('@art-md/constructs', 'FieldBlock')).toBe(fieldBlock);
		expect(service.getConstructMaybe('@art-md/constructs', 'unknown')).toBeUndefined();
	});

	it('FOR resolveEntityExpression matches a construct by package, type, and name', () => {
		const fieldBlock = makeConstructEntityFixture();
		const service = createMetaService([...entities, fieldBlock]);

		expect(service.resolveEntityExpression('@art-md/constructs:construct:FieldBlock')).toBe(
			fieldBlock,
		);
	});

	it('FOR createMetaService throws when constructs are duplicated', () => {
		const duplicated = [...entities, makeConstructEntityFixture(), makeConstructEntityFixture()];

		expect(() => createMetaService(duplicated)).toThrow(
			'Duplicate entity FieldBlock of type construct.',
		);
	});

	it('FOR packageHasConstants checks whether a package has package constants', () => {
		const service = createMetaService([...entities, makePackageEntityFixture()]);

		expect(service.packageHasConstants('@art-md/constructs')).toBe(true);
		expect(service.packageHasConstants('@art-md/parser')).toBe(false);
	});

	it('FOR getPackageConstantsMaybe returns the package constants entity or undefined', () => {
		const packageEntity = makePackageEntityFixture();
		const service = createMetaService([...entities, packageEntity]);

		expect(service.getPackageConstantsMaybe('@art-md/constructs')).toBe(packageEntity);
		expect(service.getPackageConstantsMaybe('@art-md/parser')).toBeUndefined();
	});

	it('FOR createMetaService throws when package constants are duplicated', () => {
		const duplicated = [...entities, makePackageEntityFixture(), makePackageEntityFixture()];

		expect(() => createMetaService(duplicated)).toThrow(
			'Duplicate entity constants of type package.',
		);
	});

	it('FOR resolveEntityExpression matches package constants by package, type, and name', () => {
		const packageEntity = makePackageEntityFixture();
		const service = createMetaService([...entities, packageEntity]);

		expect(service.resolveEntityExpression('@art-md/constructs:package:constants')).toBe(
			packageEntity,
		);
	});

	it('FOR getPackageNames includes the package of a package constants entity', () => {
		const service = createMetaService([...entities, makePackageEntityFixture()]);

		expect(service.getPackageNames()).toEqual([
			'@art-md/parser',
			'@art-md/serializer',
			'@art-md/constructs',
		]);
		expect(service.getPackageModuleNames('@art-md/constructs')).toEqual([]);
		expect(service.getPackageConstructNames('@art-md/constructs')).toEqual([]);
	});

	it('FOR createMetaService throws when entity data is invalid', () => {
		const invalid = { type: 'module' } as unknown as PurrfilesEntityData;

		expect(() => createMetaService([invalid])).toThrow('Invalid entity data');
	});
});
