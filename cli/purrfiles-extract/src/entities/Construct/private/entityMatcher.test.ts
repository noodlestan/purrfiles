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
	it('WHEN the directory is a direct child of the constructs root THEN yields a construct entity', async () => {
		const partial = await createEntityMatcher()(
			makeContext('constructs/FieldBlock', 'src/constructs/FieldBlock'),
		);

		expect(partial).toEqual({
			type: 'construct',
			name: 'FieldBlock',
			package: '@art-md/constructs',
			module: undefined,
			path: 'src/constructs/FieldBlock',
		});
	});

	it('WHEN the directory is the constructs root itself THEN yields no entity', async () => {
		const partial = await createEntityMatcher()(makeContext('constructs', 'src/constructs'));

		expect(partial).toBeUndefined();
	});

	it('WHEN the directory is a part subdirectory THEN yields no entity', async () => {
		const partial = await createEntityMatcher()(
			makeContext('constructs/FieldBlock/factory', 'src/constructs/FieldBlock/factory'),
		);

		expect(partial).toBeUndefined();
	});

	it('WHEN the directory is nested deeper THEN yields no entity', async () => {
		const partial = await createEntityMatcher()(
			makeContext(
				'constructs/FieldBlock/parser/private',
				'src/constructs/FieldBlock/parser/private',
			),
		);

		expect(partial).toBeUndefined();
	});

	it('WHEN the directory is under a different root THEN yields no entity', async () => {
		const partial = await createEntityMatcher()(
			makeContext('components/FieldBlock', 'src/components/FieldBlock'),
		);

		expect(partial).toBeUndefined();
	});

	it('WHEN a custom root is configured THEN matches direct children of that root', async () => {
		const partial = await createEntityMatcher({ root: 'src/constructs' })(
			makeContext('src/constructs/Tag', 'src/constructs/Tag'),
		);

		expect(partial?.name).toBe('Tag');
	});

	it('WHEN a construct directory is ignored THEN yields no entity', async () => {
		const matcher = createEntityMatcher({ ignore: ['constructs/Tag'] });

		expect(await matcher(makeContext('constructs/Tag', 'src/constructs/Tag'))).toBeUndefined();
		expect(
			await matcher(makeContext('constructs/FieldBlock', 'src/constructs/FieldBlock')),
		).toBeDefined();
	});
});
