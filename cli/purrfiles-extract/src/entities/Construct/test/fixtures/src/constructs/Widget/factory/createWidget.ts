import type { Widget } from '../types.js';

import type { WidgetFactoryData } from './types.js';

/** Builds a Widget record from data. */
export function createWidget(data: WidgetFactoryData): Widget {
	return { construct: 'Widget', name: data.name };
}
