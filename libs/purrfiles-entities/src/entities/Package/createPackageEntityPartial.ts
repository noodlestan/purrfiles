import type { EntityDataBasePartial } from '@purrception/primitives';

import type { PackageEntityPartial } from './types.js';

export function createPackageEntityPartial(
	partial: EntityDataBasePartial<'package'>,
	path: string,
): PackageEntityPartial {
	return {
		...partial,
		module: undefined,
		path,
	};
}
