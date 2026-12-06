/** The element that matches `selector`. Throws when it is missing or has another type. */
export function getElement<T extends Element>(
	selector: string,
	type: new () => T,
	parent: ParentNode = document,
) {
	const element = parent.querySelector(selector);
	if (!(element instanceof type)) throw new Error(`Missing element ${selector}.`);
	return element;
}
