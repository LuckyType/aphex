import { afterEach, describe, expect, it, vi } from 'vitest';

// gotoOptions reads the app's Kit major once, at import, so each case loads a
// fresh copy of the module against a mocked VERSION.
async function load(version: string) {
	vi.resetModules();
	vi.doMock('@sveltejs/kit', () => ({ VERSION: version }));
	return import('../src/lib/utils/navigate');
}

afterEach(() => {
	vi.doUnmock('@sveltejs/kit');
});

describe('gotoOptions', () => {
	it('spells the options SvelteKit 2 reads', async () => {
		const { gotoOptions } = await load('2.70.2');
		expect(gotoOptions()).toEqual({ replaceState: false });
		expect(gotoOptions({ replace: true, keepPosition: true, refresh: true })).toEqual({
			replaceState: true,
			keepFocus: true,
			noScroll: true,
			invalidateAll: true
		});
	});

	it('spells the options SvelteKit 3 reads, never the removed ones', async () => {
		const { gotoOptions } = await load('3.5.0');
		expect(gotoOptions()).toEqual({ replace: false });
		const all = gotoOptions({ replace: true, keepPosition: true, refresh: true });
		expect(all).toEqual({ replace: true, reset: false, refreshAll: true });
		for (const removed of ['keepFocus', 'noScroll', 'replaceState', 'invalidateAll']) {
			expect(all).not.toHaveProperty(removed);
		}
	});
});
