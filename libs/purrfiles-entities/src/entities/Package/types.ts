import type { PurrfilesEntityData, PurrfilesEntityPartial } from '../types.js';

export type PackageEntityFiles = {
	constants?: string;
};

export type PackageEntityPartial = PurrfilesEntityPartial & {
	type: 'package';
};

export type PackageEntityData = PackageEntityPartial &
	PurrfilesEntityData & {
		constants: string[];
	};
