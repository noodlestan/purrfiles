import type {
	PackageEntityData,
	PackageEntityFiles,
	PackageEntityPartial,
} from '@noodlestan/purrfiles-entities';
import { createProgram, createProgramFilesContext } from '@purrception/lang-ts-extract';
import { type DirectoryEntityProcessor, createEntityExtractContext } from '@purrception/source-fs';

import { uniqueDeclarations } from '../../../utils/index.js';

export const entityExtractor: DirectoryEntityProcessor<
	PackageEntityPartial,
	PackageEntityFiles,
	PackageEntityData
> = async (ctx, partial, files) => {
	const entityContext = createEntityExtractContext(ctx, partial);
	const programContext = createProgramFilesContext(ctx.dirMeta.path, ctx.readFile);
	const program = await createProgram(programContext, files);

	const constants = files.constants
		? uniqueDeclarations(program.extractConstants(files.constants))
		: [];

	const imported = program.extractImportedSymbols();
	const declared = program.indexDeclaredSymbols(constants);

	return [
		{
			context: entityContext,
			entity: {
				...partial,
				constants: constants.map(constant => constant.name),
				symbols: {
					imported,
					declared,
				},
			},
		},
	];
};
