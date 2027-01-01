import type { RegistryEntry } from './types.js';

/**
 * The set of block node types.
 */
export const BLOCK_TYPES = new Set(['paragraph', 'code']);

/** The registry entries. */
export const REGISTRY: RegistryEntry[] = [];

/** Whether the registry is enabled. */
export const ENABLED = true;

/** Not a constant by naming convention. */
export const notAConstant = 1;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PRIVATE_CONSTANT = 'private';
