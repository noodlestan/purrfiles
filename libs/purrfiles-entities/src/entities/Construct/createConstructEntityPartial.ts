import type { EntityDataBasePartial } from '@purrception/primitives';

import type { ConstructEntityPartial } from './types.js';

export function createConstructEntityPartial(
	partial: EntityDataBasePartial<'construct'>,
	path: string,
	module?: string,
): ConstructEntityPartial {
	return {
		...partial,
		module,
		path,
	};
}
