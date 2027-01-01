import {
	type PackageEntityPartial,
	createPackageEntityPartial,
} from '@noodlestan/purrfiles-entities';
import { createEntityPartial } from '@purrception/primitives';
import type { EntityMetaMatcher } from '@purrception/source-fs';

const PACKAGE_CONSTANTS_ENTITY_NAME = 'constants';

export function createEntityMatcher(): EntityMetaMatcher<PackageEntityPartial> {
	return async ctx => {
		if (ctx.dirMeta.relative !== '') {
			return;
		}

		// eslint-disable-next-line dot-notation
		const packageName = ctx.fsContext.meta['package'] as string;
		const partial = createEntityPartial('package', PACKAGE_CONSTANTS_ENTITY_NAME, packageName);

		return createPackageEntityPartial(partial, ctx.dirMeta.path);
	};
}
