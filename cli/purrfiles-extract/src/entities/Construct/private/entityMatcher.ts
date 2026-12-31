import {
	type ConstructEntityPartial,
	createConstructEntityPartial,
} from '@noodlestan/purrfiles-entities';
import { createEntityPartial } from '@purrception/primitives';
import type { EntityMetaMatcher } from '@purrception/source-fs';

export type EntityMatcherOptions = {
	/**
	 * Root-relative directory holding one subdirectory per construct.
	 * Defaults to `'constructs'`.
	 */
	root?: string;
	/**
	 * Directory names or root-relative paths to skip, together with their
	 * subdirectories.
	 */
	ignore?: string[];
};

function isIgnored(relative: string, ignore: string[]): boolean {
	const segments = relative.split('/');
	const candidates = new Set<string>();

	segments.forEach((segment, index) => {
		candidates.add(segment);
		candidates.add(segments.slice(0, index + 1).join('/'));
	});

	return ignore.some(entry => candidates.has(entry));
}

/**
 * Matches only the direct children of the configured constructs root: one
 * construct entity per construct directory. Part subdirectories and the root
 * itself never match.
 */
export function createEntityMatcher(
	options: EntityMatcherOptions = {},
): EntityMetaMatcher<ConstructEntityPartial> {
	const root = options.root ?? 'constructs';
	const ignore = options.ignore ?? [];
	const rootSegments = root.split('/');

	return async ctx => {
		const relative = ctx.dirMeta.relative;
		if (!relative || isIgnored(relative, ignore)) {
			return;
		}

		const segments = relative.split('/');
		if (segments.length !== rootSegments.length + 1) {
			return;
		}
		if (segments.slice(0, -1).join('/') !== root) {
			return;
		}

		const name = segments[segments.length - 1] as string;
		// eslint-disable-next-line dot-notation
		const packageName = ctx.fsContext.meta['package'] as string;
		const partial = createEntityPartial('construct', name, packageName);

		return createConstructEntityPartial(partial, ctx.dirMeta.path, undefined);
	};
}
