import type {
	ConstructEntityData,
	ConstructEntityFiles,
	ConstructEntityPartial,
	ConstructPartKind,
} from '@noodlestan/purrfiles-entities';
import {
	type DirectoryExtractAPI,
	type DirectoryExtractorOptions,
	defineDirectoryExtractor,
} from '@purrception/source-fs';

import { createEntityMatcher, createFileResolver, entityExtractor } from './private/index.js';

export type ConstructEntityExtractorOptions = DirectoryExtractorOptions<
	ConstructEntityPartial,
	ConstructEntityFiles,
	ConstructEntityData
> & {
	/** Root-relative directory holding one subdirectory per construct. Defaults to `'constructs'`. */
	root?: string;
	/** Part subdirectory names to resolve. Defaults to factory, parser, serializer. */
	parts?: ConstructPartKind[];
	/** Source extensions to read. Defaults to TypeScript source extensions. */
	extensions?: string[];
	/** Directory names or root-relative paths to skip, with their subdirectories. */
	ignore?: string[];
	/** Whether to descend into subdirectories of a construct. Defaults to `false`. */
	skipSubDirs?: boolean;
};

export type ConstructEntityExtractor = (
	options?: ConstructEntityExtractorOptions,
) => DirectoryExtractAPI;

/**
 * Creates the construct extractor: one construct entity per direct child of
 * the configured constructs root, with per-part symbols for the part
 * subdirectories the construct implements.
 *
 * Composition contract: pair this extractor with
 * `createModuleEntityExtractor({ ignore: [..., root] })` so construct
 * directories are claimed once — as constructs — and never re-emitted as
 * fragment modules (`factory`, `parser`, …).
 */
export const createConstructEntityExtractor: ConstructEntityExtractor = (options = {}) => {
	return defineDirectoryExtractor({
		match: options.matcher ?? createEntityMatcher({ root: options.root, ignore: options.ignore }),
		resolve:
			options.resolver ??
			createFileResolver({ extensions: options.extensions, parts: options.parts }),
		extract: entityExtractor,
		skipSubDirs: options.skipSubDirs ?? false,
	});
};
