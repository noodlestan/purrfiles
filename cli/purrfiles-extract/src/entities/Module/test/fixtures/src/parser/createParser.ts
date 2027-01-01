/** Creates a block parser. */
export type ParserFactory = () => { name: string };

/**
 * Creates the block parser.
 */
export const createBlockParser: ParserFactory = () => ({ name: 'block' });
