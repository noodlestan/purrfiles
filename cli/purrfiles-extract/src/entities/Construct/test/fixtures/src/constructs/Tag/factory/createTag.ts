import type { Tag } from '../types.js';

import type { TagFactoryData } from './types.js';

/** Builds a Tag record from data. */
export function createTag(data: TagFactoryData): Tag {
	return { construct: 'Tag', name: data.name };
}
