import type {
	ModuleEntityData,
	ModuleEntityFiles,
	ModuleEntityPartial,
} from '@noodlestan/purrfiles-entities';
import { createProgram, createProgramFilesContext } from '@purrception/lang-ts-extract';
import { type DirectoryEntityProcessor, createEntityExtractContext } from '@purrception/source-fs';

import { uniqueDeclarations } from '../../../utils/index.js';

export const entityExtractor: DirectoryEntityProcessor<
	ModuleEntityPartial,
	ModuleEntityFiles,
	ModuleEntityData
> = async (ctx, partial, files) => {
	const entityContext = createEntityExtractContext(ctx, partial);
	const programContext = createProgramFilesContext(ctx.dirMeta.path, ctx.readFile);
	const program = await createProgram(programContext, files);

	const docs = files.index ? program.extractDocs(files.index) : undefined;
	const functions = uniqueDeclarations(program.extractFunctions(files.functions));
	const constants = uniqueDeclarations(program.extractConstants(files.functions));
	const types = files.types ? program.extractTypes(files.types) : [];

	const imported = program.extractImportedSymbols();
	const declared = program.indexDeclaredSymbols(functions, types, constants);

	return [
		{
			context: entityContext,
			entity: {
				...partial,
				...docs,
				functions: functions.map(fn => fn.name),
				constants: constants.map(constant => constant.name),
				symbols: {
					imported,
					declared,
				},
			},
		},
	];
};
