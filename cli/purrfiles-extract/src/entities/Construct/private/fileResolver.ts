import type {
	ConstructEntityFiles,
	ConstructEntityPartial,
	ConstructPartFiles,
	ConstructPartKind,
} from '@noodlestan/purrfiles-entities';
import {
	type DirectoryExtractContext,
	type EntityFileResolver,
	createDirectoryExtractContext,
} from '@purrception/source-fs';

import {
	findIndexFile,
	findModuleEntryFile,
	findModuleSourceFiles,
	findTypesFile,
} from '../../../utils/index.js';

export type FileResolverOptions = {
	/** Source extensions to read. Defaults to TypeScript source extensions. */
	extensions?: string[];
	/** Part subdirectory names to resolve. Defaults to factory, parser, serializer. */
	parts?: ConstructPartKind[];
};

const DEFAULT_PARTS: ConstructPartKind[] = ['factory', 'parser', 'serializer'];

function resolvePartFiles(ctx: DirectoryExtractContext, extensions?: string[]): ConstructPartFiles {
	return {
		index: findIndexFile(ctx, extensions) ?? findModuleEntryFile(ctx, extensions),
		types: findTypesFile(ctx, extensions),
		functions: findModuleSourceFiles(ctx, extensions),
	};
}

/**
 * Resolves a construct directory: its aggregate index plus, per configured
 * part subdirectory that exists, that part's files flattened onto
 * `{part}Index` / `{part}Types` / `{part}Functions` keys. A part directory
 * holding nothing resolvable is skipped; a construct with neither index nor
 * parts is not a construct.
 */
export function createFileResolver(
	options: FileResolverOptions = {},
): EntityFileResolver<ConstructEntityPartial, ConstructEntityFiles> {
	const { extensions } = options;
	const parts = options.parts ?? DEFAULT_PARTS;

	return async ctx => {
		const index = findIndexFile(ctx, extensions) ?? findModuleEntryFile(ctx, extensions);
		const files: ConstructEntityFiles = {
			index,
			factoryFunctions: [],
			parserFunctions: [],
			serializerFunctions: [],
		};
		let hasParts = false;

		for (const part of parts) {
			if (!ctx.hasDir(part)) {
				continue;
			}
			const partMeta = await ctx.readDir(part);
			const partCtx = createDirectoryExtractContext(ctx.fsContext, partMeta);
			const partFiles = resolvePartFiles(partCtx, extensions);
			if (
				partFiles.index === undefined &&
				partFiles.types === undefined &&
				partFiles.functions.length === 0
			) {
				continue;
			}
			hasParts = true;
			if (partFiles.index !== undefined) {
				files[`${part}Index`] = partFiles.index;
			}
			if (partFiles.types !== undefined) {
				files[`${part}Types`] = partFiles.types;
			}
			files[`${part}Functions`] = partFiles.functions;
		}

		if (index === undefined && !hasParts) {
			return;
		}

		return files;
	};
}
