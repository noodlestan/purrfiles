import type { ConstructParserFactory } from './module/types.js';

/** The list of construct factories. */
export const FACTORIES = [{ name: 'Document' }];

/** The construct parsers. */
export const CONSTRUCT_PARSERS: ConstructParserFactory[] = [];

/**
 * The set of block node types.
 */
export const BLOCK_TYPES = new Set(['paragraph', 'code']);
