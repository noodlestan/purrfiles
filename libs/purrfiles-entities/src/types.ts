import type {
	ConstructEntityData,
	ModuleEntityData,
	PurrfilesEntityData,
} from './entities/index.js';

export type PurrfilesMetaOptions = {
	makeEntityHref?: (entity: PurrfilesEntityData, symbol?: string) => string;
};

export type PurrfilesMetaAPI = {
	getEntities(): PurrfilesEntityData[];
	getEntityMaybe<T extends PurrfilesEntityData>(
		pkg: string,
		type: string,
		name: string,
	): T | undefined;
	getEntity<T extends PurrfilesEntityData>(pkg: string, type: string, name: string): T;
	getPackageNames(): string[];
	hasPackage(pkg: string): boolean;
	getPackageModuleNames(pkg: string): string[];
	packageHasModule(pkg: string, mod: string): boolean;
	getModuleMaybe(pkg: string, mod: string): ModuleEntityData | undefined;
	getModuleEntities(pkg: string, mod: string): PurrfilesEntityData[];
	getPackageConstructNames(pkg: string): string[];
	packageHasConstruct(pkg: string, name: string): boolean;
	getConstructMaybe(pkg: string, name: string): ConstructEntityData | undefined;
	resolveEntityExpression(expression: string): PurrfilesEntityData | undefined;
	resolveLink(text: string): [displayName: string, href: string] | undefined;
};
