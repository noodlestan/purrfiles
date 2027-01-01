import type { DirectoryExtractContext } from '@purrception/source-fs';

import { getFileStem, getSourceFiles } from './sourceFiles.js';

/**
 * Finds the module's `constants.ts` file, which declares its constants.
 */
export function findConstantsFile(
	ctx: DirectoryExtractContext,
	extensions?: string[],
): string | undefined {
	return getSourceFiles(ctx, extensions).find(file => getFileStem(file) === 'constants');
}
