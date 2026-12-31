import type { ConstructEntityData } from '@noodlestan/purrfiles-entities';
import { extractEntitiesFromFileSystem } from '@purrception/source-fs';
import { describe, expect, it } from 'vitest';

import { createConstructEntityExtractor } from './createConstructEntityExtractor.js';

async function extractFixtureConstructs(): Promise<ConstructEntityData[]> {
	const extracted = await extractEntitiesFromFileSystem({
		rootDir: 'src/entities/Construct/test/fixtures/src/',
		extractors: [createConstructEntityExtractor()],
		meta: { package: '@art-fixture/widgets' },
	});

	return extracted.map(({ entity }) => entity as ConstructEntityData);
}

describe('createConstructEntityExtractor', () => {
	it('WHEN extracting the fixture constructs THEN yields one construct entity per construct directory', async () => {
		const entities = await extractFixtureConstructs();

		expect(entities.map(entity => entity.name).sort()).toEqual(['Tag', 'Widget']);
		expect(entities.every(entity => entity.type === 'construct')).toBe(true);
		expect(entities.every(entity => entity.package === '@art-fixture/widgets')).toBe(true);
	});

	it('WHEN a construct implements factory and parser parts THEN exposes per-part functions', async () => {
		const entities = await extractFixtureConstructs();
		const widget = entities.find(entity => entity.name === 'Widget');

		expect(widget?.parts?.factory?.functions).toEqual(['createWidget']);
		expect(widget?.parts?.parser?.functions).toEqual(['createWidgetParser']);
		expect(widget?.parts?.serializer).toBeUndefined();
		expect(widget?.parts?.factory?.symbols.declared).toHaveProperty('createWidget');
	});

	it('WHEN a construct implements only a factory part THEN carries only that part', async () => {
		const entities = await extractFixtureConstructs();
		const tag = entities.find(entity => entity.name === 'Tag');

		expect(Object.keys(tag?.parts ?? {})).toEqual(['factory']);
		expect(tag?.parts?.factory?.functions).toEqual(['createTag']);
	});

	it('WHEN parts are extracted THEN aggregates top-level functions in part order', async () => {
		const entities = await extractFixtureConstructs();
		const widget = entities.find(entity => entity.name === 'Widget');

		expect(widget?.functions).toEqual(['createWidget', 'createWidgetParser']);
		expect(widget?.symbols.declared).toHaveProperty('createWidgetParser');
	});
});
