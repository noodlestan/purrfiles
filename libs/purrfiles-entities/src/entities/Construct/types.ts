import type { PurrfilesEntityData, PurrfilesEntityPartial } from '../types.js';

/** The parts a construct may implement. A construct carries only the parts it implements. */
export type ConstructPartKind = 'factory' | 'parser' | 'serializer';

/** The files of one construct part. */
export type ConstructPartFiles = {
	index?: string;
	types?: string;
	functions: string[];
};

/**
 * The files of a construct entity: its aggregate index plus flat per-part
 * keys (`{part}Index`, `{part}Types`, `{part}Functions`), present only for
 * parts the construct implements. Flat so it satisfies the extraction
 * harness's `Record<string, string | string[]>` files constraint.
 */
export type ConstructEntityFiles = {
	index?: string;
	factoryIndex?: string;
	factoryTypes?: string;
	factoryFunctions: string[];
	parserIndex?: string;
	parserTypes?: string;
	parserFunctions: string[];
	serializerIndex?: string;
	serializerTypes?: string;
	serializerFunctions: string[];
};

/** One construct part's extracted content: its function names and symbol tables. */
export type ConstructPartData = {
	functions: string[];
	symbols: PurrfilesEntityData['symbols'];
};

export type ConstructEntityPartial = PurrfilesEntityPartial & {
	type: 'construct';
};

export type ConstructEntityData = ConstructEntityPartial &
	PurrfilesEntityData & {
		parts: Partial<Record<ConstructPartKind, ConstructPartData>>;
		/** Aggregated function names across parts, in part order. */
		functions: string[];
	};
