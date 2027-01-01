import type { DirectoryExtractContext } from '@purrception/source-fs';
import { describe, expect, it } from 'vitest';

import { createEntityMatcher } from './entityMatcher.js';

function makeContext(relative: string, path: string): DirectoryExtractContext {
	return {
		dirMeta: { path, relative, files: [], dirs: [] },
		fsContext: { meta: { package: '@art-md/constructs' } },
	} as unknown as DirectoryExtractContext;
}

describe('createEntityMatcher', () => {
	it('WHEN the directory is the root dir THEN yields a package entity named constants', async () => {
		const partial = await createEntityMatcher()(makeContext('', 'src/'));

		expect(partial).toEqual({
			type: 'package',
			name: 'constants',
			package: '@art-md/constructs',
			module: undefined,
			path: 'src/',
		});
	});

	it('WHEN the directory is a module dir THEN yields no package entity', async () => {
		const partial = await createEntityMatcher()(makeContext('parse', 'src/parse'));

		expect(partial).toBeUndefined();
	});
});
