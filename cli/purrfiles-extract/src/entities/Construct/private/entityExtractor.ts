import type {
	ConstructEntityData,
	ConstructEntityFiles,
	ConstructEntityPartial,
	ConstructPartData,
	ConstructPartFiles,
	ConstructPartKind,
} from '@noodlestan/purrfiles-entities';
import { createProgram, createProgramFilesContext } from '@purrception/lang-ts-extract';
import {
	type DirectoryEntityProcessor,
	createDirectoryExtractContext,
	createEntityExtractContext,
} from '@purrception/source-fs';

const PART_KINDS: ConstructPartKind[] = ['factory', 'parser', 'serializer'];

/**
 * Collapses declarations sharing the same name into a single entry.
 *
 * Function overloads yield one declaration per signature; the first one is kept as the canonical
 * declaration, mirroring how the declared symbols are indexed.
 */
function uniqueDeclarations<T extends { name: string }>(declarations: T[]): T[] {
	const seen = new Set<string>();

	return declarations.filter(declaration => {
		if (seen.has(declaration.name)) {
			return false;
		}
		seen.add(declaration.name);
		return true;
	});
}

export const entityExtractor: DirectoryEntityProcessor<
	ConstructEntityPartial,
	ConstructEntityFiles,
	ConstructEntityData
> = async (ctx, partial, files) => {
	const entityContext = createEntityExtractContext(ctx, partial);

	let docs;
	if (files.index) {
		const docsContext = createProgramFilesContext(ctx.dirMeta.path, ctx.readFile);
		const docsProgram = await createProgram(docsContext, {
			index: files.index,
			functions: [],
		});
		docs = docsProgram.extractDocs(files.index);
	}

	const parts: Partial<Record<ConstructPartKind, ConstructPartData>> = {};
	const functions: string[] = [];
	const imported: ConstructPartData['symbols']['imported'] = {};
	const declared: ConstructPartData['symbols']['declared'] = {};

	for (const part of PART_KINDS) {
		const partFunctionsFiles = files[`${part}Functions`];
		if (partFunctionsFiles === undefined || !ctx.hasDir(part)) {
			continue;
		}
		const partFiles: ConstructPartFiles = { functions: partFunctionsFiles };
		if (files[`${part}Index`] !== undefined) {
			partFiles.index = files[`${part}Index`];
		}
		if (files[`${part}Types`] !== undefined) {
			partFiles.types = files[`${part}Types`];
		}
		const partMeta = await ctx.readDir(part);
		const partCtx = createDirectoryExtractContext(ctx.fsContext, partMeta);
		const programContext = createProgramFilesContext(partMeta.path, partCtx.readFile);
		const program = await createProgram(programContext, partFiles);

		const partFunctions = uniqueDeclarations(program.extractFunctions(partFiles.functions));
		const partTypes = partFiles.types ? program.extractTypes(partFiles.types) : [];
		const partSymbols = {
			imported: program.extractImportedSymbols(),
			declared: program.indexDeclaredSymbols(partFunctions, partTypes),
		};

		parts[part] = {
			functions: partFunctions.map(fn => fn.name),
			symbols: partSymbols,
		};
		functions.push(...partFunctions.map(fn => fn.name));
		for (const [name, symbol] of Object.entries(partSymbols.imported)) {
			if (!(name in imported)) {
				imported[name] = symbol;
			}
		}
		for (const [name, symbol] of Object.entries(partSymbols.declared)) {
			if (!(name in declared)) {
				declared[name] = symbol;
			}
		}
	}

	return [
		{
			context: entityContext,
			entity: {
				...partial,
				...docs,
				parts,
				functions,
				symbols: {
					imported,
					declared,
				},
			},
		},
	];
};
