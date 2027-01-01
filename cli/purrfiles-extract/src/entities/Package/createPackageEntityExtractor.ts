import type {
	PackageEntityData,
	PackageEntityFiles,
	PackageEntityPartial,
} from '@noodlestan/purrfiles-entities';
import {
	type DirectoryExtractAPI,
	type DirectoryExtractorOptions,
	defineDirectoryExtractor,
} from '@purrception/source-fs';

import { createEntityMatcher, createFileResolver, entityExtractor } from './private/index.js';

export type PackageEntityExtractorOptions = DirectoryExtractorOptions<
	PackageEntityPartial,
	PackageEntityFiles,
	PackageEntityData
> & {
	/** Source extensions to read. Defaults to TypeScript source extensions. */
	extensions?: string[];
	/** Whether to descend into subdirectories of a module. Defaults to `false`. */
	skipSubDirs?: boolean;
};

export type PackageEntityExtractor = (
	options?: PackageEntityExtractorOptions,
) => DirectoryExtractAPI;

/**
 * Creates the package extractor: a single package entity named `constants`
 * holding the declarations of the package root `constants.ts` file.
 *
 * Composition contract: pair this extractor with `createModuleEntityExtractor`
 * so the package root `constants.ts` is claimed once by the package entity while
 * module directories keep their own constants.
 */
export const createPackageEntityExtractor: PackageEntityExtractor = (options = {}) => {
	return defineDirectoryExtractor({
		match: options.matcher ?? createEntityMatcher(),
		resolve: options.resolver ?? createFileResolver({ extensions: options.extensions }),
		extract: entityExtractor,
		skipSubDirs: options.skipSubDirs ?? false,
	});
};
