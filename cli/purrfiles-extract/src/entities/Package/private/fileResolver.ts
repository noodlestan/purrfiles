import type { PackageEntityFiles, PackageEntityPartial } from '@noodlestan/purrfiles-entities';
import type { EntityFileResolver } from '@purrception/source-fs';

import { findConstantsFile } from '../../../utils/index.js';

export type FileResolverOptions = {
	/** Source extensions to read. Defaults to TypeScript source extensions. */
	extensions?: string[];
};

/**
 * Resolves the package root files.
 *
 * No package entity exists unless the package root has a `constants.ts` file.
 */
export function createFileResolver(
	options: FileResolverOptions = {},
): EntityFileResolver<PackageEntityPartial, PackageEntityFiles> {
	const { extensions } = options;

	return async ctx => {
		const constants = findConstantsFile(ctx, extensions);

		if (constants === undefined) {
			return;
		}

		return { constants };
	};
}
